# DocAnalyze - AI Document Processing SaaS

> Advanced AI-powered document analysis, summarization, and intelligent search for PDF and DOCX files.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## 🎯 Overview

DocAnalyze is a cutting-edge SaaS application that leverages artificial intelligence to automatically process, analyze, and extract meaningful insights from your documents. Whether you're dealing with lengthy reports, contracts, research papers, or business documents, DocAnalyze transforms them into actionable intelligence.

### ✨ Key Features

- **📄 Multi-Format Support** - Process PDF and DOCX files seamlessly
- **🤖 AI-Powered Analysis** - Automatic content extraction and intelligent summarization
- **⚡ Smart Search** - Lightning-fast full-text search with highlighting
- **🎯 Key Point Extraction** - Automatically identify and highlight important sections
- **📊 Real-time Processing** - Watch as documents are analyzed in real-time
- **💰 Credit System** - Pay-as-you-go model with flexible credit packages
- **🔐 Secure & Private** - Enterprise-grade security with row-level access control
- **👥 Multi-User Dashboard** - Manage all your documents in one place
- **📱 Fully Responsive** - Works perfectly on desktop, tablet, and mobile

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- Supabase account (free tier available)

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/docanalyze.git
cd docanalyze

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env

# Start development server
npm run dev
```

### Environment Setup

1. Create a Supabase account at [supabase.com](https://supabase.com)
2. Create a new project and get your credentials
3. Add to `.env`:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_anon_key
```

The database schema will be created automatically on first run.

## 💻 Architecture

### Technology Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 18 + JavaScript + Tailwind CSS |
| **Backend** | Supabase (PostgreSQL + Edge Functions) |
| **Authentication** | Supabase Auth (Email/Password) |
| **Storage** | Supabase Storage |
| **Real-time** | Supabase Subscriptions |
| **Deployment** | Vercel + Supabase Cloud |

### Project Structure

```
src/
├── pages/
│   ├── AuthPages.jsx         # Authentication router
│   ├── LoginPage.jsx         # User login
│   ├── SignupPage.jsx        # User registration
│   └── Dashboard.jsx         # Main application dashboard
├── components/
│   ├── DocumentList.jsx      # Document management grid
│   ├── DocumentSearch.jsx    # Full-text search component
│   ├── UploadSection.jsx     # File upload handler
│   ├── CreditsDisplay.jsx    # Credits balance display
│   ├── CreditsMarketplace.jsx # Credit purchase UI
│   └── ProfileMenu.jsx       # User account menu
├── lib/
│   ├── supabase.js          # Supabase client setup
│   └── api.js               # Edge function caller
├── App.jsx                   # Root component with auth check
└── index.css                 # Global Tailwind styles

supabase/functions/
└── process-document/         # Document processing logic
    └── index.ts             # Deno edge function
```

## 🗄️ Database Schema

### Tables

#### `user_profiles`
- `id` (uuid) - User ID from auth.users
- `full_name` (text) - User's display name
- `credits` (integer) - Current credit balance
- `subscription_tier` (text) - 'free', 'pro', 'enterprise'
- `created_at` (timestamptz) - Account creation timestamp
- `updated_at` (timestamptz) - Last update timestamp

#### `documents`
- `id` (uuid) - Unique document identifier
- `user_id` (uuid) - Document owner
- `file_name` (text) - Original file name
- `file_path` (text) - Storage path
- `file_size` (bigint) - File size in bytes
- `status` (text) - 'processing' | 'completed' | 'failed'
- `summary` (text) - AI-generated summary
- `extracted_content` (text) - Full extracted text
- `key_points` (jsonb) - Array of important points
- `highlighted_sections` (jsonb) - Important section markers
- `created_at` (timestamptz) - Upload timestamp
- `updated_at` (timestamptz) - Last update timestamp

#### `search_history`
- `id` (uuid) - Record identifier
- `user_id` (uuid) - User who searched
- `document_id` (uuid) - Document searched
- `search_query` (text) - Search terms used
- `results_count` (integer) - Number of matches
- `created_at` (timestamptz) - Search timestamp

#### `credits_transactions`
- `id` (uuid) - Transaction identifier
- `user_id` (uuid) - User involved
- `amount` (integer) - Credits added/deducted
- `type` (text) - 'purchase' | 'usage' | 'refund' | 'bonus'
- `description` (text) - Transaction description
- `related_document_id` (uuid) - Associated document
- `created_at` (timestamptz) - Transaction timestamp

## 🔐 Security

### Authentication & Authorization

- **Row Level Security (RLS)** - Users can only access their own data
- **JWT Tokens** - Secure session management with Supabase Auth
- **Email/Password Auth** - Industry-standard authentication
- **Automatic User Profile** - Created via PostgreSQL trigger

### Data Protection

- **Encryption in Transit** - HTTPS/TLS for all connections
- **Encryption at Rest** - Supabase encrypted storage
- **API Key Security** - Anon key for frontend, service role for edge functions
- **CORS Protection** - Restricted cross-origin access

### RLS Policies

All tables have restrictive RLS policies:
- `SELECT` - Users can view only their own records
- `INSERT` - Users can create records with their ID
- `UPDATE` - Users can modify only their own records
- `DELETE` - Users can delete only their own records

## 💳 Credits & Billing

### Credit System

Each document processing costs **10 credits**:
- **Starter Pack**: 50 credits for $4.99
- **Professional**: 200 credits + 50 bonus for $16.99
- **Enterprise**: 1000 credits + 200 bonus for $79.99

### Credit Usage

Credits are consumed when:
- Document uploads and processing
- Advanced AI analysis features
- Premium export formats
- Priority processing queue

### Tracking

All credit transactions are logged in `credits_transactions` table with:
- Transaction type and amount
- Related document reference
- Detailed descriptions
- Timestamps for audit trails

## 🔄 Edge Functions

### process-document

Handles asynchronous document processing:

```bash
POST /functions/v1/process-document
Authorization: Bearer <jwt_token>
Content-Type: application/json

{
  "documentId": "uuid",
  "filePath": "path/to/file",
  "fileName": "document.pdf"
}
```

**Response:**
```json
{
  "success": true,
  "documentId": "uuid",
  "status": "completed"
}
```

**Features:**
- Text extraction from PDF/DOCX
- AI-powered summarization
- Key point identification
- Content highlighting
- Credit deduction

## 🎨 UI/UX Features

### Design Highlights

- **Modern Gradient Design** - Blue and cyan gradients with premium feel
- **Dark Theme** - Easy on the eyes with smooth transitions
- **Glassmorphism** - Frosted glass effects with backdrop blur
- **Smooth Animations** - Micro-interactions and page transitions
- **Responsive Layout** - Mobile-first design with breakpoints
- **Accessibility** - High contrast ratios and semantic HTML

### Components

- **Animated Loading States** - Spinning loaders and progress indicators
- **Interactive Cards** - Hover effects and scale transforms
- **Search Interface** - Real-time search with navigation
- **Modal Dialogs** - Center-aligned dialogs with blur backdrop
- **Dropdown Menus** - Context-aware user menus
- **Toast Notifications** - Success/error feedback

## 📚 Usage Guide

### Uploading Documents

1. Click **"Select File"** in the upload section
2. Choose a PDF or DOCX file
3. File will be processed automatically
4. View results in real-time

### Searching Documents

1. Open a processed document
2. Enter search terms in the search box
3. Navigate through results with arrows
4. Highlighted matches appear in document

### Managing Credits

1. Click **Credits** button in navbar
2. Select a credit package
3. Complete payment
4. Bonus credits added automatically

### Viewing Results

- **Summary**: AI-generated overview
- **Key Points**: Extracted important information
- **Full Content**: Complete extracted text
- **Highlights**: Marked important sections

## 🚢 Deployment

### Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --env VITE_SUPABASE_URL=xxx --env VITE_SUPABASE_ANON_KEY=yyy
```

### Environment Variables

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGc...
```

### Production Checklist

- [ ] Enable email verification in Supabase
- [ ] Configure custom domain
- [ ] Set up SSL certificates
- [ ] Enable analytics
- [ ] Configure backup strategy
- [ ] Set up monitoring and alerts

## 📊 Performance

### Optimization Strategies

- **Code Splitting** - Dynamic imports for routes
- **Lazy Loading** - Images and components load on-demand
- **Caching** - Browser cache for static assets
- **CDN** - Vercel edge network for fast delivery
- **Database Indexes** - Optimized queries on frequently searched columns

### Metrics

- **First Contentful Paint**: < 1.5s
- **Time to Interactive**: < 2.5s
- **Cumulative Layout Shift**: < 0.1
- **Document Processing**: < 30s average

## 🐛 Troubleshooting

### Login Issues

**Problem**: "Invalid credentials"
- **Solution**: Check email/password, reset via forgot password

**Problem**: "User not found"
- **Solution**: Create new account with signup

### Upload Problems

**Problem**: "File upload failed"
- **Solution**: Check file size (max 50MB) and format (PDF/DOCX)

**Problem**: "Insufficient credits"
- **Solution**: Purchase credits from marketplace

### Processing Issues

**Problem**: "Document still processing"
- **Solution**: Processing takes 5-30 seconds, refresh the page

**Problem**: "Poor extraction quality"
- **Solution**: Ensure PDF is not scanned image-only

## 📞 Support

- **Email**: support@docanalyze.com
- **Documentation**: https://docs.docanalyze.com
- **Issues**: GitHub Issues page
- **Discord**: Join our community server

## 📄 API Documentation

### Authentication

All API requests require Bearer token:

```javascript
fetch('/functions/v1/endpoint', {
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  }
})
```

### Error Handling

```json
{
  "error": "Error message describing what went wrong",
  "status": 400
}
```

## 🔄 CI/CD

### GitHub Actions

Automated testing and deployment on push to main branch.

```yaml
name: Deploy
on: [push]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
      - run: npm install
      - run: npm run build
      - run: npm run test
      - run: vercel --prod
```

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [Supabase Docs](https://supabase.com/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Edge Functions Guide](https://supabase.com/docs/guides/functions)

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

**© 2025 DocAnalyze** | Created by [Achref Rhouma](https://github.com/achrefrhouma)

---

## 🙏 Acknowledgments

- Built with [React](https://react.dev)
- Powered by [Supabase](https://supabase.com)
- Styled with [Tailwind CSS](https://tailwindcss.com)
- Icons from [Lucide React](https://lucide.dev)

## 🎯 Roadmap

### V2.0 (Q2 2025)
- [ ] OCR for scanned documents
- [ ] Multi-language support
- [ ] Advanced AI summaries
- [ ] Export to multiple formats
- [ ] Team collaboration features

### V3.0 (Q4 2025)
- [ ] Mobile app (iOS/Android)
- [ ] API for third-party integrations
- [ ] Custom AI models
- [ ] Advanced analytics dashboard
- [ ] SSO and enterprise features

## 🤝 Contributing

We welcome contributions! Please read our [CONTRIBUTING.md](CONTRIBUTING.md) file for details on our code of conduct and the process for submitting pull requests.

```bash
# Fork the repo
# Create feature branch
git checkout -b feature/amazing-feature

# Commit changes
git commit -m 'Add amazing feature'

# Push to branch
git push origin feature/amazing-feature

# Open Pull Request
```

## 💡 Tips & Tricks

### Maximize Document Processing
- Use high-quality PDFs for better text extraction
- Ensure documents aren't password-protected
- Split very large documents for better results

### Optimize Search
- Use specific keywords for better results
- Try variations of terms
- Combine multiple keywords with quotes

### Manage Credits Efficiently
- Buy enterprise package for volume discounts
- Receive bonus credits on every purchase
- Referral program coming soon

---

**Made with ❤️ for document enthusiasts everywhere**

For more information, visit [docanalyze.com](https://docanalyze.com)
