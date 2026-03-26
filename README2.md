# PataNyumba - House Hunting Platform

A modern house hunting web application that connects landlords and buyers with real-time chat and secure verification.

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

### 1. Install Dependencies
```bash
npm install
# or
yarn install
```

### 2. Set Up Supabase

#### Create Supabase Project
1. Go to https://supabase.com and sign up
2. Create a new project and note the URL and keys

#### Create Database Tables

In your Supabase dashboard, run these SQL queries:

**Users Table**
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  email VARCHAR(255) UNIQUE,
  full_name VARCHAR(255),
  phone VARCHAR(20),
  user_type VARCHAR(20), -- 'buyer' or 'landlord'
  id_number VARCHAR(50), -- For landlords
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

**Properties Table**
```sql
CREATE TABLE properties (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  landlord_id UUID REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR(255),
  description TEXT,
  price NUMERIC,
  location VARCHAR(255),
  bedrooms INTEGER,
  bathrooms INTEGER,
  status VARCHAR(50) DEFAULT 'available', -- 'available' or 'sold'
  viewing_fee NUMERIC,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

**Messages Table**
```sql
CREATE TABLE messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id UUID REFERENCES properties(id) ON DELETE CASCADE,
  sender_id UUID REFERENCES users(id) ON DELETE CASCADE,
  receiver_id UUID REFERENCES users(id) ON DELETE CASCADE,
  message TEXT,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

#### Create Indexes (for performance)
```sql
CREATE INDEX properties_landlord_idx ON properties(landlord_id);
CREATE INDEX properties_location_idx ON properties(location);
CREATE INDEX messages_property_idx ON messages(property_id);
CREATE INDEX messages_receiver_idx ON messages(receiver_id);
```

### 3. Configure Environment Variables

Copy the `.env2.local` file and add your Supabase credentials:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Run the Development Server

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
✅ ID verification for landlords  
✅ Private encrypted chats  
✅ Secure password hashing  
✅ Role-based access (landlord/buyer)  

## Future Enhancements

- Google Maps integration for location display
- Property image uploads with Cloudinary
- Advanced landlord verification system
- Payment integration for viewing fees
- Email notifications
- SMS alerts
- Enhanced search filters
- User ratings and reviews

## Troubleshooting

### Supabase Connection Issues
- Verify your URL and keys are correct
- Check that Supabase project is active
- Ensure database tables are created

### Authentication Not Working
- Clear browser cache
- Check .env.local file is in root directory
- Verify Supabase auth settings

### Chat Not Updating
- Ensure Supabase Real-time is enabled
- Check browser console for errors

## Support

For issues or questions, check:
1. Supabase documentation: https://supabase.com/docs
2. Next.js documentation: https://nextjs.org/docs
3. Project issues/discussions

## License

MIT License - feel free to use this project as a starting point for your own house hunting platform!
