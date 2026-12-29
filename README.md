# Accessible Contact Form with Validation

A responsive contact form built with semantic HTML, CSS and vanilla JavaScript.

## Files
- `index.html` — labelled form fields and accessible status/error regions.
- `styles.css` — responsive layout, visible focus styles and error styling.
- `script.js` — client-side validation and keyboard-friendly focus handling.

## Run the project
1. Extract the ZIP file.
2. Open the `accessible-contact-form` folder.
3. Double-click `index.html` to open it in Chrome, Edge or Firefox.
4. Try submitting the empty form, enter invalid values, then enter valid values.

No installation or framework is required.

## Validation rules
- Name: required, at least 2 characters.
- Email: required, valid email-like format.
- Subject: required, at least 3 characters.
- Message: required, at least 10 characters.

## Accessibility included
- Every input has a visible, programmatically associated `<label>`.
- Helpful instructions and errors are associated with fields using `aria-describedby`.
- Invalid fields receive `aria-invalid="true"`.
- A polite live status region announces the result.
- On an invalid submit, focus moves to the first invalid field.
- All controls are native HTML controls and can be operated with a keyboard.
- Focus indicators are visible.

## Keyboard test
1. Reload the page.
2. Press `Tab` repeatedly and confirm focus moves through each field and the button in order.
3. Type into fields using the keyboard.
4. Press `Shift + Tab` to move backwards.
5. Submit an empty form and confirm focus moves to the Name field.
6. Correct each error and submit again.

## Lighthouse accessibility check
1. Run the page locally or deploy it with GitHub Pages.
2. Open the page in Google Chrome.
3. Press `F12` (or `Ctrl + Shift + I`) to open Developer Tools.
4. Select the **Lighthouse** tab. If it is hidden, select the `>>` menu.
5. Choose **Navigation** mode and select **Accessibility** (you may also select Best Practices).
6. Click **Analyze page load** / **Generate report**.
7. Wait for the report and take a screenshot showing the Accessibility score.
8. If Lighthouse lists issues, read each recommendation, fix the relevant HTML/CSS, and run the report again.

## Deploy with GitHub Pages
1. Create a GitHub repository, for example `accessible-contact-form`.
2. Upload `index.html`, `styles.css`, `script.js` and `README.md` to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then click **Save**.
6. Wait for GitHub to publish the site. Copy the URL shown in the Pages section and open it to test.
7. Submit the live page URL and repository URL with your Lighthouse screenshot.

## Important note
This is a front-end assignment/demo. It validates the form in the browser but does not email, transmit or save messages. A real contact form needs a secure backend or a trusted form service.
