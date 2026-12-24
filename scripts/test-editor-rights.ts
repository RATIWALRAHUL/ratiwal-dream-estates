/**
 * Editors write drafts; only Admins publish, delete or change what is live. Writes sample records, so local MongoDB only:
 *   MONGODB_URI=mongodb://127.0.0.1:27099/?replicaSet=rs MONGODB_DB_NAME=editor_test \
 *   node --env-file=.env.local node_modules/tsx/dist/cli.mjs --conditions=react-server scripts/test-editor-rights.ts
 */
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import mongoose, { Types } from "mongoose";

const load = createRequire(__filename);
let token = "";
// Outside a request Next has no cookies and no page cache, so the test supplies both.
load("next/headers").cookies = async () => ({ get: () => ({ value: token }) });
load("next/headers").headers = async () => new Headers();
for (const name of ["revalidatePath", "revalidateTag", "updateTag"]) load("next/cache")[name] = () => {};

async function main() {
  assert.match(process.env.MONGODB_URI ?? "", /^mongodb:\/\/127\.0\.0\.1[:/]/, "Refusing to run: MONGODB_URI is not a local database.");
  mongoose.set("autoIndex", false);
  const { connectToDatabase } = await import("@/lib/db/mongoose");
  await connectToDatabase();
  assert.equal(mongoose.connection.host, "127.0.0.1");
  await mongoose.connection.dropDatabase();

  const { createSessionToken } = await import("@/lib/auth/session");
  const as = (role: "EDITOR" | "ADMIN") => {
    token = createSessionToken({ id: "t", email: "t@example.invalid", name: "Tester", role, isActive: true });
  };
  const cms = await import("@/lib/actions/cms.actions");
  const location = await import("@/lib/actions/location.actions");
  const plots = await import("@/lib/actions/inventory.actions");
  const media = await import("@/lib/actions/media.actions");
  const col = (name: string) => mongoose.connection.collection(name);
  const id = () => new Types.ObjectId();
  const { POST } = await import("@/app/api/dashboard/uploads/complete/route");
  const completeUpload = (assetId: string) =>
    POST(new Request("http://localhost/x", { method: "POST", body: JSON.stringify({ assetId }) }) as never);
  const form = (fields: Record<string, string>) => {
    const data = new FormData();
    for (const [key, value] of Object.entries(fields)) data.append(key, value);
    return data;
  };
  const refused = async (what: string, result: Promise<{ success: boolean; message?: string }>, why = /Insufficient permissions|live on the website|Only drafts/) => {
    const res = await result;
    assert.equal(res.success, false, `Editor must not: ${what}`);
    assert.match(res.message ?? "", why, what);
  };
  const allowed = async (what: string, result: Promise<{ success: boolean; message?: string }>) => {
    const res = await result;
    assert.equal(res.success, true, `${what}: ${res.message}`);
  };

  const [liveFaq, livePage, liveLoc, draftLoc, liveProp, draftProp] = [id(), id(), id(), id(), id(), id()];
  const [livePlot, draftPlot, livePhoto, draftPhoto, redirect] = [id(), id(), id(), id(), id()];
  const faq = { category: "COMPANY", question: "Is this a question?", answerHtml: "An answer." };
  await col("cmsfaqitems").insertOne({ _id: liveFaq, ...faq, slug: "live", plainTextAnswer: "An answer.", status: "PUBLISHED" });
  await col("cmsentries").insertOne({ _id: livePage, title: "Live", slug: "live-page", contentType: "BLOG_POST", status: "PUBLISHED", blocks: [], version: 1 });
  await col("locations").insertMany([
    { _id: liveLoc, name: "A", slug: "a", publicationStatus: "PUBLISHED", version: 1 },
    { _id: draftLoc, name: "B", slug: "b", publicationStatus: "DRAFT", version: 1 },
  ]);
  await col("properties").insertMany([
    { _id: liveProp, title: "A", slug: "a", publicationStatus: "PUBLISHED" },
    { _id: draftProp, title: "B", slug: "b", publicationStatus: "DRAFT" },
  ]);
  await col("plotoptions").insertMany([
    { _id: livePlot, propertyId: liveProp, plotNumber: "1", status: "AVAILABLE", areaSqFt: 900, __v: 0 },
    { _id: draftPlot, propertyId: draftProp, plotNumber: "2", status: "AVAILABLE", areaSqFt: 900, __v: 0 },
  ]);
  const photo = { ownerType: "PROPERTY", assetCategory: "IMAGE", status: "READY", safeDisplayName: "p", uploadedBy: "t" };
  await col("mediaassets").insertMany([{ _id: livePhoto, ownerId: liveProp, ...photo }, { _id: draftPhoto, ownerId: draftProp, ...photo }]);
  await col("redirectrules").insertOne({ _id: redirect, sourcePath: "/old", destinationPath: "/faq", redirectType: "301", status: "ACTIVE", reason: "t" });

  as("EDITOR");
  await refused("publish a page", cms.publishCmsAction(String(livePage)));
  await refused("restore an old page version", cms.rollbackCmsVersionAction(String(livePage), 1));
  await refused("save a live page", cms.saveCmsDraftAction(form({ entryId: String(livePage), contentType: "BLOG_POST", title: "X", slug: "live-page" })));
  await refused("add a redirect", cms.createRedirectAction("/x", "/faq"));
  await refused("delete a redirect", cms.deleteRedirectAction(String(redirect)));
  await refused("save a testimonial", cms.saveTestimonialAction(form({ clientName: "T", testimonialText: "T" })));
  await refused("publish an FAQ", cms.publishFaqAction(String(liveFaq)));
  await refused("delete an FAQ", cms.deleteFaqAction(String(liveFaq)));
  await refused("change a live FAQ", cms.saveFaqAction(form({ ...faq, id: String(liveFaq), slug: "live", status: "DRAFT" })));
  await refused("change a live location", location.updateLocationAction(String(liveLoc), { expectedVersion: 1, name: "Changed" } as never));
  await refused("delete part of a location", location.removeMicroMarketAction(String(draftLoc), String(id())));
  await refused("change a plot on a live property", plots.changePlotOptionStatusAction(String(liveProp), String(livePlot), "SOLD" as never));
  await refused("choose the main photo of a live property", media.setPrimaryImageAction(String(livePhoto)));
  await refused("reorder photos of a live property", media.reorderMediaAction("PROPERTY", String(liveProp), [String(livePhoto)]));
  await refused("reorder with a query in place of the type", media.reorderMediaAction({ $ne: "x" } as never, String(liveProp), [String(livePhoto)]), /Invalid ownerType/);
  const twoFaced = { _id: String(draftProp), id: liveProp.id, toHexString: () => String(liveProp) };
  await refused("reorder with an object in place of the id", media.reorderMediaAction("PROPERTY", twoFaced as never, [String(livePhoto)]), /Invalid ownerId/);
  await refused("reorder with an object in place of a photo id", media.reorderMediaAction("PROPERTY", String(draftProp), [twoFaced as never]), /array of ids/);
  const upload = await completeUpload(String(livePhoto));
  assert.equal(upload.status, 403, "finish an upload for a live property");
  await refused("delete a photo", media.detachAssetAction(String(draftPhoto)));
  assert.equal((await col("cmsfaqitems").findOne({ _id: liveFaq }))?.status, "PUBLISHED");
  assert.equal((await col("cmsentries").findOne({ _id: livePage }))?.status, "PUBLISHED", "the live page must stay on the website");
  assert.equal((await col("locations").findOne({ _id: liveLoc }))?.name, "A");

  // Drafts stay open to Editors, and asking for PUBLISHED still gives a draft.
  await allowed("write an FAQ draft", cms.saveFaqAction(form({ ...faq, slug: "new-one", status: "PUBLISHED" })));
  const draft = await col("cmsfaqitems").findOne({ slug: "new-one" });
  assert.equal(draft?.status, "DRAFT");
  await allowed("edit an FAQ draft", cms.saveFaqAction(form({ ...faq, id: String(draft!._id), slug: "new-one", answerHtml: "Better." })));
  await allowed("write a page draft", cms.saveCmsDraftAction(form({ contentType: "BLOG_POST", title: "New", slug: "brand-new-page" })));
  await allowed("change a plot on a draft property", plots.changePlotOptionStatusAction(String(draftProp), String(draftPlot), "SOLD" as never));
  await allowed("choose the main photo of a draft property", media.setPrimaryImageAction(String(draftPhoto)));

  as("ADMIN");
  await allowed("Admin publishes the FAQ", cms.publishFaqAction(String(draft!._id)));
  await allowed("Admin adds a redirect", cms.createRedirectAction("/y", "/faq"));
  await allowed("Admin deletes a redirect", cms.deleteRedirectAction(String(redirect)));
  await allowed("Admin deletes an FAQ", cms.deleteFaqAction(String(liveFaq)));
  await allowed("Admin changes a live plot", plots.changePlotOptionStatusAction(String(liveProp), String(livePlot), "SOLD" as never));
  await allowed("Admin deletes a photo", media.detachAssetAction(String(livePhoto)));

  await mongoose.connection.dropDatabase();
  console.log("Editor rights: ALL PASSED");
  process.exit(0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
