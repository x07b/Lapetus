# Lapetus React Migration

The website has been successfully converted from PHP to React.js!

## Key Changes

### Structure
- **Old**: PHP files (`index.php`, `admin/portfolio.php`, etc.)
- **New**: React components in `src/` directory with client-side routing

### Data Management
- **Old**: JSON file stored on server (`admin/portfolio_data.json`)
- **New**: LocalStorage (browser-based, no server needed)

### Authentication
- **Old**: PHP sessions
- **New**: LocalStorage-based authentication

## Installation & Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

The app will open at `http://localhost:3000`

### 3. Build for Production
```bash
npm run build
```

Output will be in the `dist/` folder

## File Structure

```
src/
├── main.jsx              # React entry point
├── App.jsx               # Main router component
├── components/
│   ├── Header.jsx        # Navigation header
│   ├── Footer.jsx        # Footer component
│   └── ProtectedRoute.jsx # Protected admin routes
├── pages/
│   ├── HomePage.jsx      # Main home page
│   ├── AdminPortfolio.jsx # Portfolio management
│   └── AdminLogin.jsx    # Admin login page
├── hooks/
│   ├── usePortfolio.js   # Portfolio data management hook
│   └── useAuth.js        # Authentication hook
└── css/
    └── styles.css        # Existing CSS (unchanged)
```

## Routes

### Public Routes
- `/` - Home page
- `/services`, `/portfolio`, `/about`, `/contact`, etc. - All link sections on home

### Admin Routes
- `/admin/login` - Admin login page
- `/admin/portfolio` - Portfolio management (protected)

## Admin Access

**Default Credentials:**
- Password: `admin123`

**To Change Password:**
1. Open `src/hooks/useAuth.js`
2. Find the line: `const DEFAULT_PASSWORD = 'admin123'`
3. Change to your desired password

## Adding Portfolio Items

1. Go to `/admin/login` and enter the password
2. You'll be redirected to `/admin/portfolio`
3. Fill in:
   - **Image URL**: Full URL to the image
   - **Title**: Project name
   - **Slogan**: Brief description
   - **Link**: URL that opens when clicked
4. Click "Add Portfolio Item"

Items are automatically saved to browser LocalStorage.

## Deploying

### To Netlify / Vercel
```bash
npm run build
# Deploy the 'dist' folder
```

### To Traditional Hosting
```bash
npm run build
# Copy the 'dist' folder contents to your hosting
# Configure server to route all requests to index.html (SPA)
```

### Server Configuration for SPA
If your server returns 404 for unknown routes, add this to your server config:

**Apache (.htaccess):**
```
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

**Nginx:**
```nginx
location / {
  try_files $uri /index.html;
}
```

## Features

✅ Server-side rendering not needed
✅ Data persists in browser (LocalStorage)
✅ No database required
✅ Fast client-side navigation
✅ Admin dashboard fully functional
✅ Password-protected admin area
✅ Responsive design maintained

## Troubleshooting

**Portfolio items not showing?**
- Clear browser cache or use Incognito mode
- Check browser DevTools > Application > LocalStorage

**Admin login not working?**
- Password is case-sensitive
- Default password: `admin123`
- Check if LocalStorage is enabled in browser

**Routes not working?**
- Ensure you're using the dev server (`npm run dev`)
- Don't open files directly in browser

## No More PHP!

All PHP files can be deleted:
- `index.php` ✓ Replaced by React
- `admin/portfolio.php` ✓ Replaced by React
- `admin/login.php` ✓ Replaced by React
- `admin/portfolio_data.json` ✓ Replaced by LocalStorage
- All other `admin/*.php` files ✓ Can be deleted
