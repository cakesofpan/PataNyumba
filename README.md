# PataNyumba - House Hunting Platform

A modern house hunting web application that connects buyers with properties for sale, posted by landlords with real-time chat between buyers and sellers and secure verification.

## Tech Stack

- **Frontend**: Next.js 14 with React 18
- **Backend**: Supabase (Database, Auth, Real-time, Storage)
- **Styling**: Tailwind CSS
- **Language**: TypeScript

## Features

### For Landlords
✅ Create account with ID verification  
✅ Post property listings with details (price, location, bedrooms, bathrooms)  
✅ Set optional viewing fees  
✅ Mark properties as sold  
✅ Manage profile and listings  
✅ Chat with potential buyers  

### For Buyers
✅ Sign up to create an account  
✅ Browse available properties  
✅ Filter properties by location and price  
✅ View detailed property information  
✅ Private chat with landlords  
✅ View posting dates  

## Project Structure

```
PataNyumba2/
├── pages2/                   # Next.js pages
│   ├── auth2/               # Authentication pages
│   │   ├── signin2.tsx
│   │   └── signup2.tsx
│   ├── property2/
│   │   └── [id]2.tsx       # Property detail page
│   ├── api2/               # API routes
│   ├── _app2.tsx           # App wrapper
│   ├── index2.tsx          # Home page
│   ├── dashboard2.tsx      # Landlord dashboard
│   └── messages2.tsx       # Chat page
├── components2/            # React components
│   ├── Navbar2.tsx
│   ├── PropertyCard2.tsx
│   ├── PropertyFilter2.tsx
│   └── Chat2.tsx
├── lib2/                   # Libraries & services
│   ├── supabase2.ts       # Supabase client
│   ├── auth2.ts           # Auth service
│   ├── properties2.ts     # Property service
│   └── chat2.ts           # Chat service
├── styles2/               # Global styles
│   └── globals2.css
├── utils2/                # Utility functions
├── package2.json
├── next2.config.js
├── tailwind2.config.js
├── tsconfig2.json
├── postcss2.config.js
└── .env2.local           # Environment variables
```

## Setup Instructions

### Prerequisites
- Node.js 16+ installed
- Supabase account (free at https://supabase.com)
- npm or yarn package manager

### Run the Development Server

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## Usage

### For New Landlords
1. Go to **Sign Up**
2. Select **Landlord** as account type
3. Fill in your details with National ID number
4. Go to **Dashboard** to post properties
5. Chat with interested buyers

### For Buyers
1. Go to **Sign Up**
2. Select **Buyer** as account type
3. No ID verification required
4. Browse available properties on home page
5. Filter by location or price
6. Click on a property to view details
7. Sign in required to chat with landlord

## Real-Time Features

The app uses Supabase Real-time to provide:
- Live chat messages
- Real-time property updates
- Instant notifications

## Security Features

✅ User authentication via Supabase Auth   
✅ Private encrypted chats  
✅ Secure password hashing  
✅ Role-based access (landlord/buyer)  

## Future Enhancements

- Google Maps integration for location display
- ID verification for landlords 
- Property image uploads with Cloudinary
- Advanced landlord verification system
- Payment integration for viewing fees
- Email notifications
- SMS alerts
- Enhanced search filters
- User ratings and reviews
