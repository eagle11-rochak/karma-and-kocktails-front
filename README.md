# Karma & Kocktails Restaurant Website

A comprehensive restaurant website built with React, TypeScript, and Tailwind CSS featuring online ordering, user authentication, and a beautiful responsive design.

## 🚀 Features

- **Responsive Design**: Works perfectly on mobile, tablet, and desktop
- **Online Ordering System**: Full cart functionality with quantity controls
- **User Authentication**: Sign up, sign in, and user profiles
- **Menu Management**: Interactive menu with categories and search
- **Order Tracking**: Real-time order status updates
- **Payment Integration**: Ready for payment gateway integration
- **WhatsApp Integration**: Direct customer support chat
- **Beautiful Animations**: Smooth transitions with Motion React
- **Modern UI**: Glass morphism effects and gradient designs
- **Branch Selection**: Multiple restaurant locations
- **Admin Dashboard Ready**: Backend infrastructure in place

## 🛠 Technologies Used

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS v4, Custom CSS animations
- **Animations**: Motion React (Framer Motion successor)
- **Icons**: Lucide React
- **UI Components**: Radix UI (shadcn/ui)
- **Backend**: Supabase (optional - has offline fallbacks)
- **Database**: PostgreSQL via Supabase
- **Authentication**: Supabase Auth

## 📦 Installation & Setup

### Prerequisites
- Node.js 18+ (Download from [nodejs.org](https://nodejs.org))
- npm (comes with Node.js) or yarn

### Step-by-Step Installation

1. **Download/Clone the Project**
   ```bash
   # Download and extract the project files to a folder named "karma-kocktails"
   cd karma-kocktails
   ```

2. **Clean Install Dependencies**
   ```bash
   # Delete any existing node_modules and package-lock.json (if present)
   rm -rf node_modules package-lock.json
   
   # Install dependencies
   npm install
   
   # If npm install fails, try:
   npm install --legacy-peer-deps
   
   # Or use yarn instead:
   yarn install
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   
   # Or with yarn:
   yarn dev
   ```

4. **Open in Browser**
   - The app will automatically open at `http://localhost:5173`
   - If it doesn't open automatically, navigate to that URL manually

5. **Build for Production (Optional)**
   ```bash
   npm run build
   
   # Preview the production build:
   npm run preview
   ```

### 🚨 Troubleshooting Installation Issues

**If you get dependency conflicts:**
```bash
npm install --legacy-peer-deps --force
```

**If you get permission errors (Windows):**
- Run Command Prompt or PowerShell as Administrator
- Or use: `npm config set prefix %APPDATA%\npm`

**If packages fail to install:**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and try again
rm -rf node_modules package-lock.json
npm install
```

**Alternative: Use Yarn**
```bash
# Install yarn globally
npm install -g yarn

# Then use yarn instead of npm
yarn install
yarn dev
```

## 🏗 Project Structure

```
karma-kocktails/
├── App.tsx                 # Main application component
├── main.tsx               # Application entry point
├── index.html             # HTML template
├── package.json           # Dependencies and scripts
├── vite.config.ts         # Vite configuration
├── tsconfig.json          # TypeScript configuration
├── components/
│   ├── ui/               # Reusable UI components (shadcn/ui)
│   ├── pages/            # Page components
│   ├── AuthProvider.tsx  # Authentication context
│   └── AuthModal.tsx     # Login/Register modal
├── contexts/
│   └── CartContext.tsx   # Shopping cart state management
├── types/
│   └── index.ts          # TypeScript type definitions
├── utils/
│   └── supabase/         # Supabase configuration
├── styles/
│   └── globals.css       # Global styles and Tailwind configuration
└── supabase/
    └── functions/        # Backend serverless functions
```

## 🎨 Customization

### Update Restaurant Information
1. **Menu Items**: Edit `defaultMenuItems` array in `App.tsx`
2. **Branch Locations**: Update `defaultBranches` array in `App.tsx`
3. **Contact Info**: Modify WhatsApp number and contact details
4. **Branding**: Change logo, colors, and restaurant name

### Customize Styling
- **Colors**: Update CSS variables in `/styles/globals.css`
- **Fonts**: Change font imports and CSS font-family declarations
- **Animations**: Modify Motion React animations in components

## 🔧 Backend Setup (Optional)

The app works perfectly without backend setup using demo data. For full functionality:

1. **Create Supabase Account**: Go to [supabase.com](https://supabase.com)
2. **Get Project Details**: Copy your project URL and anon key
3. **Update Configuration**: Edit `/utils/supabase/info.tsx`
4. **Environment Variables**: Create `.env.local` with your keys

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## 🚀 Deployment Options

### Netlify (Easiest)
1. Run `npm run build`
2. Upload `dist` folder to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `dist`

### Vercel
1. Connect GitHub repository
2. Auto-detected settings should work
3. Add environment variables if using Supabase

### Other Hosting
- Upload the `dist` folder contents to any web server
- Ensure server serves `index.html` for all routes (SPA routing)

## 🎯 Features Included

### Customer Features
- ✅ Beautiful responsive homepage
- ✅ Interactive menu with categories
- ✅ Shopping cart with quantity controls
- ✅ User authentication (sign up/sign in)
- ✅ Order tracking system
- ✅ Branch selection
- ✅ WhatsApp integration
- ✅ Mobile-friendly design
- ✅ Smooth animations and transitions

### Ready for Extension
- 🔄 Payment gateway integration
- 🔄 Email notifications
- 🔄 Admin dashboard
- 🔄 Inventory management
- 🔄 Analytics integration
- 🔄 Multi-language support

## 📱 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest) 
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🆘 Getting Help

### Common Issues

**White screen on startup?**
- Check browser console for errors
- Ensure all files are present
- Try clearing browser cache

**Styling looks broken?**
- Verify Tailwind CSS is loading
- Check for console errors
- Ensure globals.css is imported

**Can't install dependencies?**
- Update Node.js to latest version
- Clear npm cache: `npm cache clean --force`
- Try using yarn instead of npm

### Contact Support
- Check console errors first
- Ensure Node.js version 18+
- Try the troubleshooting steps above

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

**Quick Start Checklist:**
- [ ] Node.js 18+ installed
- [ ] Project files downloaded
- [ ] Run `npm install`
- [ ] Run `npm run dev`
- [ ] Open `http://localhost:5173`
- [ ] Customize menu and branding
- [ ] Deploy to your preferred hosting

**Happy coding! 🍕🍹**