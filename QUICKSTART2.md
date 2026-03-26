# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Install Dependencies
```bash
cd c:\Users\Administrator\Documents\PataNyumba2
npm install
```

This will install:
- Next.js & React
- Supabase client
- Tailwind CSS and dependencies

### Step 2: Create Supabase Account
1. Visit https://supabase.com/sign-up
2. Create a new project
3. Copy your **Project URL** and **Anon Key** from project settings

### Step 3: Setup Database
1. Go to SQL Editor in Supabase
2. Create a new query
3. Copy and paste the SQL from the setup section in README2.md
4. Run the queries to create all tables

### Step 4: Configure Environment
1. In the PataNyumba2 folder, create `.env.local` file:
```
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Step 5: Run the App
```bash
npm run dev
```

Visit http://localhost:3000 🎉

## 📝 File Naming Convention

All application files are suffixed with "2" to avoid conflicts:
- `pages2/` - All page files
- `components2/` - React components  
- `lib2/` - Services and libraries
- `styles2/` - CSS files
- `utils2/` - Utilities

## 🎯 Main Pages

| URL | Description |
|-----|------------|
| `/` | Browse all properties |
| `/auth/signin` | Sign in page |
| `/auth/signup` | Sign up page |
| `/property/[id]` | Property details |
| `/dashboard` | Landlord dashboard |
| `/messages` | Chat with landlords |

## 💡 Key Features Built In

✅ User Authentication (Sign up/Sign in)  
✅ Role-based Access (Landlord/Buyer)  
✅ Property Listings  
✅ Real-time Chat  
✅ Location Filtering  
✅ Price Filtering  
✅ Property Status Management  
✅ Responsive Design  

## 🔧 Available Commands

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run linting
```

## 📱 Test Accounts

After setting up, create test accounts:

**Test Landlord:**
- Email: landlord@test.com
- Password: Test@123
- ID Number: 12345678

**Test Buyer:**
- Email: buyer@test.com  
- Password: Test@123

## ⚠️ Important Notes

1. **API Keys**: Keep your `.env.local` file private, never commit to git
2. **Database**: Ensure all tables are created before running the app
3. **Images**: The app currently doesn't handle images - add Cloudinary later
4. **Maps**: Add Google Maps integration when needed

## 🆘 Common Issues & Solutions

### "Cannot find module" errors
```bash
npm install
npm run dev
```

### Supabase connection fails
- Verify URL and keys in `.env.local`
- Check Supabase project is active
- Restart dev server

### Pages won't load
- Clear browser cache (Ctrl+Shift+Delete)
- Check browser console for errors (F12)
- Ensure all tables exist in Supabase

## 📚 Next Steps

1. Test the app with sample properties
2. Customize styling in `styles2/globals2.css`
3. Add image upload functionality
4. Integrate Google Maps for location
5. Add email notifications
6. Deploy to Vercel/Netlify

Happy coding! 🎊
