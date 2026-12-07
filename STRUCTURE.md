# Application Structure

The landing page remains the root `index.html`, with the existing global `style.css` and `script.js`. Feature areas have reserved folders so their code can be separated incrementally without breaking the existing application.

```text
.
├── index.html             # Home / landing page and current app shell
├── style.css              # Current shared stylesheet
├── script.js              # Current application and routing logic
├── assets/                # Images and other static assets
├── auth/
│   ├── login.html         # Sign-in entry (currently returns to the app)
│   ├── signup.html        # Vendor sign-up entry (currently returns to the app)
│   └── README.md
├── vendor/                # Vendor workspace (currently in the app shell)
├── officer/               # Officer workspace (currently in the app shell)
├── admin/                 # Administrator workspace (currently in the app shell)
├── tracking/              # Invoice tracking (currently in the app shell)
└── shared/                # Future shared modules and components
```

The role workspaces remain implemented in the existing application; this change adds an organized structure without duplicating business logic or altering existing routes.
