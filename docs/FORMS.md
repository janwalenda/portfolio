# Forms

Forms are built in Sanity and submitted to [Netlify Forms](https://docs.netlify.com/manage/forms/setup/).

## Build a form

1. In the Studio, open **Forms** and create a form.
2. Set a title; **Form name in Netlify** is filled from it. Submissions are listed under that name in Netlify. Renaming it later starts a new, empty form there.
3. Add fields. Each field has a label, a technical name (unique within the form), a type and optional help text. Available types: text, email, phone, multi-line text, number, date, dropdown, radio buttons, checkbox and file upload (8 MB per submission in total).
4. Keep **Ask for privacy consent** on for forms that collect personal data. It adds a required checkbox linking to `/datenschutz`.
5. Publish the form, then add a **Form** block to a page and pick the form.

## How submissions reach Netlify

Netlify only accepts forms it found in static HTML at deploy time. Before every build, `npm run forms:generate` (`scripts/generate-netlify-forms.mts`, run by `prebuild`) loads all published forms from Sanity and writes them to `public/__forms.html` (generated, not committed). The rendered forms post to that file as `multipart/form-data`.

On Netlify the build fails if the forms cannot be loaded, so a deploy never ships a form that Netlify doesn't know.

**A new or changed form needs a new deploy** before submissions of new fields are stored. To do that automatically:

1. Netlify: **Project configuration → Build & deploy → Build hooks**, create a hook for `main`.
2. Sanity: **manage.sanity.io → API → Webhooks**, add a webhook with that URL, filter `_type == "form"`, triggered on create, update and delete.

## Notifications

Netlify: **Project configuration → Notifications → Emails and webhooks → Form submission notifications**. Add one per form or one for all forms.

Spam is filtered by Netlify and by the hidden `bot-field` honeypot.
