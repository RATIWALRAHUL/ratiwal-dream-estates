/**
 * Trash self-check. Deletes and restores sample records, so it only runs against a local MongoDB replica set:
 *   MONGODB_URI=mongodb://127.0.0.1:27099/?replicaSet=rs MONGODB_DB_NAME=trash_test \
 *   node --env-file=.env.local node_modules/tsx/dist/cli.mjs --conditions=react-server scripts/test-trash.ts
 */
import assert from "node:assert/strict";
import mongoose, { Types } from "mongoose";

async function main() {
  assert.match(process.env.MONGODB_URI ?? "", /^mongodb:\/\/127\.0\.0\.1[:/]/, "Refusing to run: MONGODB_URI is not a local database.");
  mongoose.set("autoIndex", false);
  const { connectToDatabase } = await import("@/lib/db/mongoose");
  await connectToDatabase();
  assert.equal(mongoose.connection.host, "127.0.0.1");
  await mongoose.connection.dropDatabase();

  const { removeRecords, restoreRecords, purgeRecords, listTrash } = await import("@/lib/services/trash.service");
  const { notArchived } = await import("@/lib/services/archived-filter");
  const { TrashItem } = await import("@/models/TrashItem");
  await TrashItem.createIndexes();
  const col = (name: string) => mongoose.connection.collection(name);
  const actor = { id: "t", email: "t@example.invalid", name: "Tester", role: "ADMIN" as const, isActive: true };
  const id = () => new Types.ObjectId();
  const s = String;
  const item = async (docId: Types.ObjectId) => s((await TrashItem.findOne({ docId }))!._id);

  // Property takes its plots and photos along and comes back unchanged.
  const loc = id(), prop = id(), other = id();
  await col("locations").insertOne({ _id: loc, name: "Jaipur", slug: "jaipur" });
  await col("properties").insertMany([
    { _id: prop, title: "A", slug: "a", locationId: loc, empty: {}, nested: { when: new Date(5) } },
    { _id: other, title: "B", slug: "b", locationId: loc },
  ]);
  await col("plotoptions").insertMany([{ propertyId: prop, plotNumber: "1" }, { propertyId: prop, plotNumber: "2" }, { propertyId: other, plotNumber: "9" }]);
  await col("mediaassets").insertOne({ ownerId: prop, ownerType: "PROPERTY" });
  const before = await col("properties").findOne({ _id: prop });

  let r = await removeRecords("location", [s(loc)], actor);
  assert.equal(r.done.length, 0, "a location with properties must stay");
  assert.match(r.problems[0], /still has properties/);

  r = await removeRecords("property", [s(prop), "not-an-id", s(id())], actor);
  assert.deepEqual(r.done, [s(prop)]);
  assert.equal(await col("properties").countDocuments(), 1);
  assert.equal(await col("plotoptions").countDocuments(), 1);
  assert.equal(await col("mediaassets").countDocuments(), 0);
  const days = ((await TrashItem.findOne({ docId: prop }))!.expiresAt!.getTime() - Date.now()) / 86_400_000;
  assert.ok(days > 29.9 && days <= 30, "removed for good after 30 days");

  r = await restoreRecords([await item(prop)], actor);
  assert.equal(r.done.length, 1);
  assert.deepEqual(await col("properties").findOne({ _id: prop }), before, "restored exactly as it was");
  assert.equal(await col("plotoptions").countDocuments(), 3);
  assert.equal(await col("mediaassets").countDocuments(), 1);
  assert.equal(await TrashItem.countDocuments(), 0);

  // A property in a deal stays.
  await col("deals").insertOne({ propertyId: prop, dealNumber: "D1" });
  r = await removeRecords("property", [s(prop)], actor);
  assert.equal(r.done.length, 0);
  await col("deals").deleteMany({});

  // Property cannot come back before its location.
  await removeRecords("property", [s(prop), s(other)], actor);
  await removeRecords("location", [s(loc)], actor);
  r = await restoreRecords([await item(prop)], actor);
  assert.match(r.problems[0], /restore its location first/);
  await restoreRecords([await item(loc)], actor);
  assert.equal((await restoreRecords([await item(prop)], actor)).done.length, 1);

  // Same slug taken meanwhile: nothing is lost, the item stays in the Trash.
  await col("properties").createIndex({ slug: 1 }, { unique: true });
  await col("properties").insertOne({ title: "B2", slug: "b" });
  r = await restoreRecords([await item(other)], actor);
  assert.match(r.problems[0], /already uses/);
  assert.equal(await TrashItem.countDocuments({ docId: other }), 1);
  assert.equal(await col("plotoptions").countDocuments({ propertyId: other }), 0, "failed restore leaves nothing behind");

  // Leads have no end date.
  const lead = id();
  await col("leads").insertOne({ _id: lead, fullName: "Sample" });
  await removeRecords("lead", [s(lead)], actor);
  assert.equal((await TrashItem.findOne({ docId: lead }))!.expiresAt, undefined);

  // Bookings are archived: still stored, only left out of the list, never deleted for good.
  const booking = id();
  await col("bookings").insertOne({ _id: booking, bookingNumber: "BK1" });
  assert.deepEqual(await notArchived("booking"), {});
  await removeRecords("booking", [s(booking)], actor);
  await removeRecords("booking", [s(booking)], actor);
  assert.equal(await col("bookings").countDocuments(), 1);
  assert.equal(await col("bookings").countDocuments(await notArchived("booking")), 0);
  assert.equal(await TrashItem.countDocuments({ docId: booking }), 1);
  const archived = await item(booking);
  assert.equal((await purgeRecords([archived], actor)).done.length, 0);
  await restoreRecords([archived], actor);
  assert.equal(await col("bookings").countDocuments(await notArchived("booking")), 1);

  // Delete forever, and the index that empties the Trash.
  assert.equal((await purgeRecords([await item(lead)], actor)).done.length, 1);
  assert.equal((await listTrash("TRASH", "lead")).total, 0);
  assert.equal((await listTrash("TRASH")).rows[0].title, "B");
  const ttl = (await TrashItem.collection.indexes()).find((i) => i.key.expiresAt);
  assert.equal(ttl?.expireAfterSeconds, 0);

  await mongoose.connection.dropDatabase();
  await mongoose.disconnect();
  console.log("Trash: all checks passed");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
