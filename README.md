# Code Snippets Storage App

A simple React.js application that allows users to paste code snippets, store them in Supabase, and display them below the input area.

## Features

- ✅ Input textarea for pasting code
- ✅ Store code snippets in Supabase database
- ✅ Display stored code snippets with timestamps
- ✅ Real-time updates when new snippets are added
- ✅ Clean and responsive UI

## Tech Stack

- **Frontend**: React.js with Vite
- **Backend**: Supabase (Database + API)
- **Styling**: CSS

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
npm install
```

### 2. Set up Supabase

1. Go to [supabase.com](https://supabase.com) and create a new project
2. In your Supabase dashboard, go to the SQL Editor
3. Run this SQL command to create the required table:

```sql
CREATE TABLE code_snippets (
  id BIGSERIAL PRIMARY KEY,
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

4. Go to Settings > API to get your project URL and anon key

### 3. Configure Environment Variables

1. Rename `.env.local` and update it with your Supabase credentials:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Run the Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## How to Use

1. Paste any code snippet in the textarea
2. Click "Save Code" to store it in Supabase
3. View all stored snippets below the input area
4. Snippets are displayed with timestamps in descending order (newest first)

## Project Structure

```
src/
├── lib/
│   └── supabase.js     # Supabase client configuration
├── App.jsx             # Main application component
├── App.css            # Application styles
└── main.jsx           # React entry point
```

## Database Schema

The app uses a simple `code_snippets` table with:
- `id`: Auto-incrementing primary key
- `content`: Text content of the code snippet
- `created_at`: Timestamp when the snippet was created
