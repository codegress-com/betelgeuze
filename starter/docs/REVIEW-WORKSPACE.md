# Review workspace

## Local preview

Run `make install`, then `make demo` to open a workspace with synthetic feedback or `make run` to start with an empty feedback queue. Both listen on loopback and keep their databases in separate directories under `.pocketbase/`. The demo accounts are created on first use and existing records are preserved.

| Role | Email | Local password |
| --- | --- | --- |
| PocketBase administrator and preview maintainer | `admin@betelgeuze.dev` | `betelgeuze-demo` |
| Preview reviewer | `reviewer@betelgeuze.dev` | `betelgeuze-demo` |

Open the [preview](http://127.0.0.1:3000) or the [PocketBase dashboard](http://127.0.0.1:8090/_/). The administrator and maintainer are separate PocketBase records with the same local credentials. A preview account never receives a superuser token through the preview.

A reviewer opens **Feedback**, adds a note, enters the affected relative path, and submits. Each note stores the build revision and is available to the members of that preview workspace. The maintainer can filter notes by text or status, mark them as reviewed, reopen them, and export the complete queue. Original note text, path and revision stay fixed.

## Private customer preview

Use a fresh PocketBase data directory for each customer or group allowed to see the same notes. The local runners seed well-known credentials, so use the commands below for a clean hosted preview. Provision the first PocketBase superuser from a private loopback session and create verified records in the `reviewers` collection. Assign `reviewer` to customer accounts and `maintainer` to the person who will export and reconcile notes. Give each person a unique password through an appropriate confidential channel.

Run the PocketBase server behind your HTTPS proxy. Restrict its admin dashboard to the project maintainers' network. Keep the data directory persistent and private. Example upstream commands for a preview at `https://preview.example.com` with a separate PocketBase origin:

```sh
./scripts/pocketbase --dir=/var/lib/my-preview/pb_data --automigrate=false serve \
  --http=127.0.0.1:8090 --origins=https://preview.example.com
```

Set the customer-facing PocketBase HTTPS origin and a short revision ID before building Next.js. The browser uses that PocketBase URL directly. Keep superuser credentials outside the Next.js environment.

```sh
NEXT_PUBLIC_POCKETBASE_URL=https://preview-data.example.com \
NEXT_PUBLIC_BETELGEUZE_REVISION=review-03 npm run build
npm run start -- --hostname 127.0.0.1 --port 3000
```

After a revision deploy, use a reviewer account to submit a test note, reload it, and confirm the expected path and revision. If the note list is empty or sign-in fails, check the deployed browser URL, CORS origin, the verified flag and the target PocketBase database.

## Move notes into the specification

Use **Export JSON** as a maintainer. From the project root, run `betelgeuze feedback import /path/to/betelgeuze-feedback.json`. Store the disposition of each note with `betelgeuze feedback resolve`. The app's reviewed status is independent of the product decision. An applied note references the linked functional requirement.

Use `app/` for the product's routes and keep the reusable `components/ui/` primitives and the design tokens in `app/globals.css`. The starter owns `/feedback`. You can replace the overview with your principal journey, then link to `/feedback` from the relevant screens. Pass the URL-encoded relative path in the `path` query parameter to prefill the form, for example `/feedback?path=%2Forders`. Keep the feedback package and product behaviors documented in the FDD and scenario log.

- [PocketBase documentation](https://pocketbase.io/docs/)
- [PocketBase access rules](https://pocketbase.io/docs/api-rules-and-filters/)
- [Next.js environment variables](https://nextjs.org/docs/app/guides/environment-variables)
