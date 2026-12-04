$app.rootCmd.addCommand(new Command({
  use: "seed-local [fixtures]",
  short: "Seed local-only synthetic accounts and optional example feedback",
  run: (cmd, args) => {
    const password = "betelgeuze-demo";
    const adminEmail = "admin@betelgeuze.dev";
    const addFixtures = args[0] === "fixtures";

    $app.runInTransaction((app) => {
      function ensureAccount(collection, email, role) {
        const matches = app.findRecordsByFilter(collection, "email = {:email}", "", 1, 0, { email });
        if (matches.length) return;
        const account = new Record(app.findCollectionByNameOrId(collection));
        account.setEmail(email);
        account.setPassword(password);
        account.setVerified(true);
        if (role) account.set("role", role);
        app.save(account);
      }

      ensureAccount("_superusers", adminEmail);
      ensureAccount("reviewers", adminEmail, "maintainer");
      ensureAccount("reviewers", "reviewer@betelgeuze.dev", "reviewer");
      if (!addFixtures) return;

      const feedback = app.findCollectionByNameOrId("preview_feedback");
      const fixtures = [
        ["demofeedback001", "Preserve the selected status filter when I revisit the feedback queue.", "/feedback", "new"],
        ["demofeedback002", "Make the review status easier to scan on a phone.", "/", "new"],
        ["demofeedback003", "Keep the primary action visible on narrow screens.", "/", "reviewed"],
      ];
      for (const [id, message, route, status] of fixtures) {
        if (app.findRecordsByFilter("preview_feedback", "id = {:id}", "", 1, 0, { id }).length) continue;
        const record = new Record(feedback);
        record.id = id;
        record.set("message", message);
        record.set("route", route);
        record.set("revision", "local");
        record.set("status", status);
        app.save(record);
      }
    });
  },
}));
