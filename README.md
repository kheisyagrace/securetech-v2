# SecureTech Portal - Full-Stack Next.js

A comprehensive research center portal built with Next.js 15, Prisma ORM, and PostgreSQL.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Database**: PostgreSQL with Prisma ORM
- **Styling**: Tailwind CSS
- **Authentication**: JWT (access + refresh tokens)
- **Rich Text Editor**: TipTap

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Copy `.env.example` to `.env` and update the values:

```bash
cp .env.example .env
```

Update `DATABASE_URL` with your PostgreSQL connection string.

### 3. Setup Database

```bash
# Generate Prisma client
npx prisma generate

# Run migrations
npx prisma migrate dev

# Seed initial data
npx prisma db seed
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Default Admin Credentials

After seeding:
- **Email**: admin@securetech.com
- **Password**: admin123

## Project Structure

```
src/
├── app/
│   ├── api/           # API Routes (backend)
│   │   ├── auth/      # Authentication endpoints
│   │   ├── admin/     # Admin-only endpoints
│   │   └── ...        # Public endpoints
│   ├── admin/         # Admin dashboard pages
│   ├── auth/          # Login/Register pages
│   └── ...            # Public pages
├── components/        # React components
├── lib/
│   ├── prisma.ts      # Prisma client
│   ├── auth.ts        # Auth utilities
│   ├── api.ts         # Client-side API
│   └── utils.ts       # Helper functions
└── prisma/
    ├── schema.prisma  # Database schema
    └── seed.ts        # Seed script
```

## API Endpoints

### Public
- `POST /api/auth/login` - Login
- `POST /api/auth/register` - Register
- `POST /api/auth/refresh` - Refresh token
- `GET /api/news` - List news
- `GET /api/publications` - List publications
- `GET /api/collaborate-page` - Collaborate sections
- `POST /api/collaboration-request` - Submit collaboration request

### Admin (requires auth)
- `GET/POST /api/admin/news` - Manage news
- `PUT/DELETE /api/admin/news/[id]` - Update/delete news
- `GET/POST /api/admin/heroes` - Manage heroes
- And more...

## Deployment

Build for production:

```bash
npm run build
npm start
```

For Plesk hosting, use the Node.js application manager with:
- **Document Root**: `/` 
- **Application URL**: Your domain
- **Application Startup File**: `node_modules/.bin/next` (or use npm start script)
