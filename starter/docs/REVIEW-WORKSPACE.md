[Workspace README](../README.md) / Review workspace

# Share a review workspace

Use the local demo to try the workflow. Use a fresh data directory, individual accounts, and HTTPS when you share a preview with customers.

## Try a local review

Run `make install`, then `make demo` to open the starter with synthetic notes. Use `make run` for a separate, initially empty queue. Both runners listen on loopback and preserve their own databases under `.pocketbase/`.

| Role | Email | Local password |
| --- | --- | --- |
| Preview reviewer | `reviewer@betelgeuze.dev` | `betelgeuze-demo` |
| Preview maintainer and local PocketBase administrator | `admin@betelgeuze.dev` | `betelgeuze-demo` |

Open the [feedback page](http://127.0.0.1:3000/feedback) or the [PocketBase dashboard](http://127.0.0.1:8090/_/). The preview maintainer and PocketBase superuser are separate accounts that share the local credentials. The preview authenticates against the `reviewers` collection.

| Action | Reviewer | Maintainer |
| --- | --- | --- |
| Submit feedback and read the shared queue | Yes | Yes |
| Mark a note as reviewed or reopen it | — | Yes |
| Export the entire queue as JSON | — | Yes |

Each note keeps the original text, path, and revision. Use the same preview for people authorized to see the same notes.

## Prepare a private preview

### Provision PocketBase

Use a fresh persistent database for each customer or group. Run `make install` from the generated project to install the pinned dependencies and binary. The local demo and run commands seed well-known credentials, so use the PocketBase wrapper directly for the hosted database.

```sh
./scripts/pocketbase --dir=/var/lib/my-preview/pb_data --automigrate=false migrate up
./scripts/pocketbase --dir=/var/lib/my-preview/pb_data --automigrate=false serve \
  --http=127.0.0.1:8090 --origins=https://preview.example.com
```

Open the dashboard through a private loopback session and provision the first PocketBase superuser. In **reviewers**, create a record with its own email and password for each participant, mark it **verified**, and assign `reviewer` or `maintainer` under **role**. Send individual credentials through an appropriate confidential channel.

Keep the data directory private and backed up. Expose the PocketBase API through an HTTPS proxy, and restrict dashboard access to maintainers. If the generated product routes also require private access, configure that access on the preview host before sharing.

### Build and serve the preview

Set the customer-facing PocketBase HTTPS origin and a revision identifier before building Next.js. The browser uses that PocketBase URL directly. Keep superuser credentials outside the Next.js environment.

```sh
NEXT_PUBLIC_POCKETBASE_URL=https://preview-data.example.com \
NEXT_PUBLIC_BETELGEUZE_REVISION=review-03 npm run build
npm run start -- --hostname 127.0.0.1 --port 3000
```

Put the preview behind its own HTTPS proxy at the origin allowed by PocketBase, here `https://preview.example.com`. Before inviting users, sign in with a reviewer account, submit a test note, reload, and confirm the expected path and revision. Then confirm that a maintainer can export the note.

| Symptom | Check |
| --- | --- |
| Sign-in fails | Check the account's password, verified flag, and target PocketBase database. |
| The browser blocks the request | Check the browser-facing PocketBase URL, HTTPS, and allowed preview origin. |
| A note has the wrong revision | Set `NEXT_PUBLIC_BETELGEUZE_REVISION` for the intended build and redeploy it. |

## Connect product screens and export decisions

Build product routes in `app/`. Keep the reusable controls in `components/ui/` and design tokens in `app/globals.css`. Link reviewers to `/feedback` from the screens they should review. For example, `/feedback?path=%2Forders` prefills `/orders`.

As a maintainer, use **Export JSON**. From the project root, run `betelgeuze feedback import /path/to/betelgeuze-feedback.json`. Use `betelgeuze feedback list` to find the note and `betelgeuze feedback resolve` to record the product decision. An applied note needs a defined `FR-###` heading in the project's FDD. Update the preview, FDD, and scenario log in the same revision.

[PocketBase documentation](https://pocketbase.io/docs/) · [PocketBase access rules](https://pocketbase.io/docs/api-rules-and-filters/) · [Next.js environment variables](https://nextjs.org/docs/app/guides/environment-variables)
