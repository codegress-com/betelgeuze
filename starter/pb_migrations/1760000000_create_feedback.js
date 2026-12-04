// PocketBase applies migrations in a transaction.
migrate((app) => {
  const reviewers = new Collection({
    type: "auth",
    name: "reviewers",
    passwordAuth: { enabled: true, identityFields: ["email"] },
    authRule: "verified = true",
    fields: [
      { name: "role", type: "select", required: true, maxSelect: 1, values: ["reviewer", "maintainer"] },
    ],
  });
  app.save(reviewers);

  const signedIn = `@request.auth.collectionId = '${reviewers.id}' && @request.auth.verified = true`;
  const maintainer = `${signedIn} && @request.auth.role = 'maintainer'`;
  app.save(new Collection({
    type: "base",
    name: "preview_feedback",
    listRule: signedIn,
    viewRule: signedIn,
    createRule: `${signedIn} && @request.body.status = 'new'`,
    updateRule: `${maintainer} && @request.body.message:changed = false && @request.body.route:changed = false && @request.body.revision:changed = false`,
    deleteRule: null,
    fields: [
      { name: "message", type: "text", required: true, max: 2000, pattern: "\\S" },
      { name: "route", type: "text", required: true, max: 200, pattern: "^/($|[^/\\s\\\\][^\\s\\\\]*$)" },
      { name: "revision", type: "text", required: true, max: 80, pattern: "\\S" },
      { name: "status", type: "select", required: true, maxSelect: 1, values: ["new", "reviewed"] },
      { name: "created", type: "autodate", onCreate: true },
      { name: "updated", type: "autodate", onCreate: true, onUpdate: true },
    ],
  }));
}, (app) => {
  app.delete(app.findCollectionByNameOrId("preview_feedback"));
  app.delete(app.findCollectionByNameOrId("reviewers"));
});
