# DSA Progress Tracker

A full-stack web application to track your Data Structures & Algorithms learning progress with NeonDB database persistence and deployment on Vercel.

## 🚀 Features

- ✅ **Progress Tracking** - Mark problems as completed/incomplete with real-time statistics
- ⭐ **Star/Bookmark System** - Star important problems for later review
- 🔗 **Platform Integration** - Quick links to YouTube, LeetCode, GeeksforGeeks, and Blog articles
- 📊 **Visual Progress Bars** - Track progress at topic and subtopic levels
- 📱 **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- 💾 **Database Persistence** - All progress saved in NeonDB (PostgreSQL)

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 (App Router), React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes (Serverless Functions)
- **Database**: NeonDB (PostgreSQL)
- **ORM**: Prisma
- **Deployment**: Vercel
- **Icons**: React Icons

## 📋 Prerequisites

- Node.js 18+ installed
- A NeonDB account (free tier available at [neon.tech](https://neon.tech))
- Git installed

## 🏁 Getting Started

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd DSA-Progress-Tracker
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Setup Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` and add your NeonDB connection string:

```env
DATABASE_URL="postgresql://user:password@host/dbname?sslmode=require"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

To get your NeonDB connection string:
1. Go to [neon.tech](https://neon.tech) and sign up/login
2. Create a new project
3. Copy the connection string from the dashboard
4. Paste it into your `.env` file

### 4. Setup Database

Generate Prisma client:

```bash
npx prisma generate
```

Push the schema to your database:

```bash
npx prisma db push
```

### 5. Seed the Database

Make sure your CSV file (`Master DSA using GFG and Leetcode - Sheet1.csv`) is in the root directory, then run:

```bash
npm run prisma:seed
```

This will parse your CSV file and populate the database with all topics, subtopics, and problems.

### 6. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application!

## 📁 Project Structure

```
DSA-Progress-Tracker/
├── prisma/
│   ├── schema.prisma          # Database schema
│   └── seed.ts                # Database seeding script
├── src/
│   ├── app/
│   │   ├── api/               # API routes
│   │   ├── starred/           # Starred problems page
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Home page
│   │   └── globals.css        # Global styles
│   ├── components/            # React components
│   ├── lib/                   # Utility functions
│   └── types/                 # TypeScript types
├── .env                       # Environment variables (create this)
├── .env.example               # Environment variables example
├── package.json               # Dependencies
└── README.md                  # This file
```

## 🚢 Deployment to Vercel

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

### 2. Deploy on Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "Import Project"
3. Import your GitHub repository
4. Add environment variables:
   - `DATABASE_URL`: Your NeonDB connection string
   - `NEXT_PUBLIC_APP_URL`: Your production URL (e.g., `https://your-app.vercel.app`)
5. Click "Deploy"

### 3. Seed Production Database

After deployment, you can seed your production database by running the seed script locally with the production DATABASE_URL, or use Vercel CLI:

```bash
# Install Vercel CLI
npm i -g vercel

# Link your project
vercel link

# Run the seed command
vercel env pull .env.local
npm run prisma:seed
```

## 📱 Usage

### Home Page
- View all topics and subtopics
- See your overall progress statistics
- Mark problems as completed by clicking the circle icon
- Star problems for later review
- Click platform buttons to open problem links

### Starred Page
- View all starred problems in one place
- Unstar problems when you're done reviewing them

## 🎨 Customization

### Update Platform Colors

Edit `tailwind.config.js` to change platform button colors:

```javascript
colors: {
  youtube: '#FF0000',
  leetcode: '#FFA116',
  gfg: '#2F8D46',
  article: '#3B82F6',
}
```

### Modify Database Schema

1. Edit `prisma/schema.prisma`
2. Run `npx prisma db push` to apply changes
3. Run `npx prisma generate` to update Prisma client

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run prisma:seed` - Seed the database

## 📝 CSV File Format

Your CSV file should have the following structure:

```csv
Completed,Problem Title,Problem Link,YouTube Link,Article Link
,1. Basics of programming,,,
,1.1 Time and Space Complexity,,,
Completed,Problem Name,https://leetcode.com/...,https://youtube.com/...,https://blog.com/...
```

## 🐛 Troubleshooting

### Database Connection Issues
- Verify your DATABASE_URL is correct
- Check if your IP is whitelisted in NeonDB (if applicable)
- Ensure the database exists

### Build Errors
- Run `npm install` to ensure all dependencies are installed
- Delete `.next` folder and rebuild: `rm -rf .next && npm run build`

### Prisma Issues
- Run `npx prisma generate` to regenerate Prisma client
- Run `npx prisma db push` to sync schema with database

## 📄 License

MIT License - feel free to use this project for your own learning!

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

If you encounter any issues or have questions, please open an issue on GitHub.

---

**Happy Learning! 🎯**
