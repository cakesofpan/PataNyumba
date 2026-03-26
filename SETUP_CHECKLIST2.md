# PataNyumba Setup Checklist ✅

Follow these steps to get your house hunting platform up and running.

## Pre-Project Setup
- [ ] Node.js 16+ installed on your machine
- [ ] Supabase account created at https://supabase.com
- [ ] VS Code or preferred code editor ready

## Project Installation
- [ ] Navigate to project directory: `cd c:\Users\Administrator\Documents\PataNyumba2`
- [ ] Run: `npm install`
- [ ] Wait for all dependencies to install successfully

## Supabase Configuration

### Create Supabase Project
- [ ] Login to https://supabase.com
- [ ] Create new organization/project
- [ ] Copy Project URL (looks like: `https://xxxxx.supabase.co`)
- [ ] Copy Anon Key from Settings → API

### Create Database Tables
- [ ] Go to SQL Editor in your Supabase project
- [ ] Open [README2.md](README2.md) or [QUICKSTART2.md](QUICKSTART2.md)
- [ ] Copy the Users table SQL and run it
- [ ] Copy the Properties table SQL and run it
- [ ] Copy the Messages table SQL and run it
- [ ] Copy the Indexes SQL and run it

### Configure Environment Variables
- [ ] Create `.env.local` in project root
- [ ] Add these variables with your Supabase details:
  ```
  NEXT_PUBLIC_SUPABASE_URL=your_project_url
  NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
  SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
  NEXT_PUBLIC_APP_URL=http://localhost:3000
  ```
- [ ] Save the file

## Local Development
- [ ] Run: `npm run dev`
- [ ] Open http://localhost:3000 in browser
- [ ] Verify landing page loads correctly

## Test the Application

### Test User Creation
- [ ] Create landlord account (select "Landlord" on signup)
- [ ] Landlord must fill ID number
- [ ] Create buyer account (select "Buyer" on signup)
- [ ] Buyer does NOT need ID verification

### Test Landlord Features
- [ ] Sign in as landlord
- [ ] Go to Dashboard
- [ ] Click "Add New Property"
- [ ] Fill in property details (price, location, bedrooms, bathrooms)
- [ ] Optionally set viewing fee
- [ ] Submit property

### Test Property Browsing (as Buyer)
- [ ] Sign in as buyer
- [ ] Go to home page
- [ ] Verify properties appear in grid
- [ ] Test location filter
- [ ] Test price filter
- [ ] Click on a property to view details

### Test Chat Functionality
- [ ] From property detail page, click "Message Landlord"
- [ ] Type a message and send
- [ ] Switch to landlord account
- [ ] Go to Messages
- [ ] Verify you can see and reply to messages

### Test Property Management
- [ ] Sign in as landlord
- [ ] Go to Dashboard
- [ ] Verify your posted property appears
- [ ] Try "Mark as Sold" button
- [ ] Try "Delete" button

## Production Deployment (Later)

### Before Deploying
- [ ] Test all features work correctly
- [ ] Check mobile responsiveness (F12 → toggle device toolbar)
- [ ] Verify error handling
- [ ] Test with different browsers

### Deploy to Vercel (Recommended)
- [ ] Push code to GitHub
- [ ] Go to https://vercel.com
- [ ] Import your GitHub repository
- [ ] Add environment variables in Vercel settings
- [ ] Deploy!

### Deploy to Other Platforms
- [ ] Netlify: https://netlify.com
- [ ] Heroku: https://heroku.com
- [ ] AWS: https://aws.amazon.com
- [ ] DigitalOcean: https://digitalocean.com

## Customization Options

### For Later (Optional Features)
- [ ] Add Google Maps API for location display
- [ ] Add Cloudinary for property image hosting
- [ ] Add email notifications
- [ ] Add SMS alerts with Twilio
- [ ] Add payment gateway for viewing fees
- [ ] Add user ratings and reviews
- [ ] Add advanced search filters
- [ ] Add property image gallery

### Styling Customization
- [ ] Edit `styles2/globals2.css` for global styles
- [ ] Edit `tailwind2.config.js` for Tailwind customization
- [ ] Update colors in Navbar2.tsx for branding
- [ ] Modify logo in Navbar2.tsx

## Troubleshooting

### Issue: "Cannot find module @supabase/supabase-js"
**Solution:** Run `npm install` again or delete node_modules and reinstall

### Issue: 404 errors on pages
**Solution:** Make sure files are in `pages2/` directory and restart dev server

### Issue: Supabase connection fails
**Solution:** 
- Verify .env.local has correct URL and keys
- Check Supabase project status
- Ensure tables are created in SQL Editor
- Restart development server

### Issue: Chat not showing messages
**Solution:**
- Check that messages table exists in Supabase
- Verify both users are signed in
- Check browser console (F12) for errors
- Ensure Real-time is enabled in Supabase

### Issue: Styling looks broken
**Solution:**
- Clear browser cache (Ctrl+Shift+Delete)
- Restart development server
- Check `styles2/globals2.css` is being loaded
- Verify `tailwind2.config.js` has correct content paths

## Final Checks
- [ ] All pages load without console errors
- [ ] Authentication is working (signup/signin)
- [ ] Properties can be created and viewed
- [ ] Filtering works correctly
- [ ] Chat is functional between users
- [ ] Responsive design works on mobile
- [ ] No sensitive data exposed in code

## Next Steps
1. Test with real data
2. Customize branding and colors
3. Add additional features as needed
4. Deploy to production
5. Monitor and maintain the application

---

**Congratulations!** 🎉 Your PataNyumba house hunting platform is ready to use!

For detailed instructions, see [README2.md](README2.md) and [QUICKSTART2.md](QUICKSTART2.md)
