# 🚀 Quick Start Guide

Follow these steps to get your DSA Progress Tracker up and running in minutes!

## Step 1: Install Dependencies

```bash
npm install
```

Wait for all packages to install...

## Step 2: Get Your NeonDB Connection String

1. Visit https://neon.tech
2. Sign up or log in
3. Click "Create Project"
4. Give it a name (e.g., "dsa-tracker")
5. Copy the connection string (looks like: `postgresql://user:password@host/dbname`)

## Step 3: Create .env File

```bash
# Create .env file from example
copy .env.example .env
```

Or manually create a `.env` file with:

```
DATABASE_URL="paste-your-neondb-connection-string-here"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

## Step 4: Setup Database

```bash
# Generate Prisma client
npx prisma generate

# Push schema to database
npx prisma db push
```

## Step 5: Seed Your Data

Make sure your CSV file is in the root folder, then:

```bash
npm run prisma:seed
```

You should see messages like:
```
✅ Created topic: 1. Basics of programming
✅ Created subtopic: 1.1 Time and Space Complexity
✅ Created problem: Problem Name
🎉 Seed completed!
```

## Step 6: Start Development Server

```bash
npm run dev
```

Open your browser to: http://localhost:3000

## 🎉 That's It!

You should now see:
- Your topics and subtopics organized
- All problems from your CSV file
- Progress bars and statistics
- Platform buttons for links

## 🔧 Troubleshooting

### Issue: Module not found errors
**Solution**: Run `npm install` again

### Issue: Prisma client errors
**Solution**: Run `npx prisma generate`

### Issue: Database connection failed
**Solution**: 
- Check your DATABASE_URL in .env
- Ensure NeonDB project is active
- Verify the connection string is correct

### Issue: Seed script fails
**Solution**:
- Verify CSV file is in root directory
- Check CSV file name matches: `Master DSA using GFG and Leetcode - Sheet1.csv`
- Ensure database is empty or run `npx prisma db push --force-reset`

## 📝 Next Actions

1. ✅ Mark some problems as completed
2. ⭐ Star important problems
3. 🔍 Check the Starred page
4. 📊 Watch your progress statistics update
5. 🚀 Deploy to Vercel (optional)

## 🚀 Deploy to Vercel

```bash
# Push to GitHub first
git init
git add .
git commit -m "Initial commit"
git push

# Then:
# 1. Go to vercel.com
# 2. Import your GitHub repo
# 3. Add DATABASE_URL environment variable
# 4. Deploy!
```

## 📚 Documentation

- Full setup guide: `README.md`
- Project details: `PROJECT_SUMMARY.md`
- Design specs: `design_and_implementation.md`

---

**Enjoy tracking your DSA progress! 🎯**
