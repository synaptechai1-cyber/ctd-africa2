# CTD Africa Website

Creative Media & Strategy Agency landing page.

## Deployment (Cloudflare Pages via GitHub)

1. Push this repo to GitHub
2. Go to [Cloudflare Pages](https://pages.cloudflare.com/)
3. Click **Create a project → Connect to Git**
4. Select your GitHub repo
5. Build settings:
   - **Framework preset:** None
   - **Build command:** (leave blank)
   - **Build output directory:** `/` (root)
6. Click **Save and Deploy**

Your site will be live at `https://your-project.pages.dev` and you can add a custom domain in Cloudflare Pages settings.

## Form Setup (Formspree)

The contact form uses Formspree for email delivery to `info@ctd-africa.com`.

1. Go to [formspree.io](https://formspree.io)
2. Create a free account
3. Create a new form pointing to `info@ctd-africa.com`
4. Copy your form ID (e.g. `xjkveplv`)
5. In `js/main.js`, replace `xjkveplv` in both fetch URLs with your actual form ID

## PayFast Setup

1. Sign up at [payfast.co.za](https://www.payfast.co.za)
2. Get your **Merchant ID** and **Merchant Key** from your dashboard
3. In `index.html`, update the PayFast form hidden inputs:
   ```html
   <input type="hidden" name="merchant_id" value="YOUR_MERCHANT_ID" />
   <input type="hidden" name="merchant_key" value="YOUR_MERCHANT_KEY" />
   ```
4. Update the `return_url`, `cancel_url`, and `notify_url` to your live domain

## Structure

```
ctd-africa/
├── index.html          # Main landing page
├── css/
│   └── style.css       # All styles
├── js/
│   └── main.js         # Interactions, forms, PayFast
├── images/
│   ├── logo.png        # CTD Africa logo
│   └── ctd-bg.png      # Network background
├── _redirects          # Cloudflare Pages SPA routing
├── _headers            # Security & cache headers
└── README.md
```
