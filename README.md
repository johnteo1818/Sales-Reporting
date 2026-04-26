# Sales Reporting System

A web-based sales submission system with user authentication, allowing cashiers to log daily sales data and export reports.

## Features

- User authentication (email/password via Supabase)
- Sales submission form with all 22 fields from Excel template
- Auto-calculation of register collection
- View submission history with filtering
- Export submissions to Excel
- Responsive design

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Database:** PostgreSQL (via Supabase)
- **Authentication:** Supabase Auth
- **Styling:** Tailwind CSS
- **Form Handling:** React Hook Form + Zod
- **Export:** xlsx library

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Supabase

1. Create a project at [supabase.com](https://supabase.com)
2. Get your project URL and anon key from Settings > API
3. Create the `sales_submissions` table with the following SQL:

```sql
CREATE TABLE IF NOT EXISTS public.sales_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  day VARCHAR(20) NOT NULL,
  shift VARCHAR(20) NOT NULL,
  cashier VARCHAR(100) NOT NULL,
  notes TEXT,
  coins DECIMAL(10,2) DEFAULT 0,
  debtor_pymt DECIMAL(10,2) DEFAULT 0,
  debtor_owe DECIMAL(10,2) DEFAULT 0,
  rebate DECIMAL(10,2) DEFAULT 0,
  owner_motor DECIMAL(10,2) DEFAULT 0,
  cash_out DECIMAL(10,2) DEFAULT 0,
  other DECIMAL(10,2) DEFAULT 0,
  visa DECIMAL(10,2) DEFAULT 0,
  master DECIMAL(10,2) DEFAULT 0,
  fleet DECIMAL(10,2) DEFAULT 0,
  debit DECIMAL(10,2) DEFAULT 0,
  tng_qr DECIMAL(10,2) DEFAULT 0,
  e_wallet DECIMAL(10,2) DEFAULT 0,
  duit_now DECIMAL(10,2) DEFAULT 0,
  redemption DECIMAL(10,2) DEFAULT 0,
  manual_cc DECIMAL(10,2) DEFAULT 0,
  register_collection DECIMAL(10,2) DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE public.sales_submissions ENABLE ROW LEVEL SECURITY;

-- Create policies (users can only see their own submissions)
CREATE POLICY "Users can view their own submissions" ON public.sales_submissions
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own submissions" ON public.sales_submissions
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own submissions" ON public.sales_submissions
  FOR DELETE USING (auth.uid() = user_id);
```

### 3. Configure Environment Variables

```bash
cp .env.local.example .env.local
```

Edit `.env.local` and add your Supabase credentials:

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## Project Structure

```
sales-reporting/
├── src/
│   ├── app/
│   │   ├── login/page.tsx         # Login/Signup page
│   │   ├── dashboard/page.tsx     # Dashboard with stats
│   │   ├── submissions/
│   │   │   ├── page.tsx           # Submissions list
│   │   │   └── new/page.tsx       # New submission form
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── SalesForm.tsx          # Main form component
│   │   └── ui/                    # Reusable UI components
│   ├── lib/
│   │   ├── supabase/              # Supabase client setup
│   │   ├── validations/           # Zod schemas
│   │   └── utils/                 # Utility functions
│   └── types/                     # TypeScript types
├── .env.local.example
├── package.json
└── README.md
```

## Form Fields

The form matches the Excel template with these fields:

| Category | Fields |
|----------|--------|
| Basic | Date, Day, Shift, Cashier, Notes |
| Cash | Coins, Debtor Pymt, Debtor Owe, Rebate, Owner Motor, Cash Out, Other |
| Cards | Visa, Mastercard, Fleet, Debit |
| E-Wallet | TNG QR, E-wallet, DuitNow |
| Other | Redemption, Manual CC, Register Collection |

## Deployment

The app can be deployed to Vercel:

1. Push to GitHub
2. Connect to Vercel
3. Add environment variables
4. Deploy

## License

MIT
