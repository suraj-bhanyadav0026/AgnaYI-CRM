# AgnaYI Real Estate CRM

A complete, production-grade Real Estate CRM Web Application built with a modern tech stack.

## 🚀 Tech Stack
- **Backend**: Node.js (Express) with TypeScript, Prisma ORM
- **Frontend**: React.js (Vite), Vanilla CSS (Premium Aesthetic), Recharts
- **Database**: PostgreSQL (via Docker), Redis (for Caching/Sockets)
- **Real-Time**: Socket.io for notifications
- **Deploy**: Docker & Docker Compose

## 📁 Architecture & Modules
- **Authentication**: JWT based, RBAC (Admin, Manager, Agent)
- **Lead Management**: Full CRUD, status tracking, AI lead scoring (mocked), n8n webhooks
- **Property Management**: Listings, amenities, S3 placeholder
- **Client Management**: Buyers/Sellers tracking, Tags
- **Deal Management**: Interactive Kanban Pipeline
- **Communication Hub**: Timeline for calls, emails, visits, SMS (Twilio mock)
- **Reports & Analytics**: Real-time charts (Recharts)

## 🛠️ Setup Instructions

### Local Development Setup

1. **Install Dependencies**
   ```bash
   cd backend && npm install
   cd ../frontend && npm install
   ```

2. **Database Setup**
   Ensure you have a PostgreSQL database running, or use the Docker compose file to spin one up.
   Create a `.env` file in the `backend/` directory:
   ```env
   DATABASE_URL="postgresql://postgres:password123@localhost:5432/agnayi_crm?schema=public"
   JWT_SECRET="super_secret_key"
   PORT=5000
   ```

3. **Prisma Schema Sync**
   ```bash
   cd backend
   npx prisma generate
   npx prisma db push
   ```

4. **Run Development Servers**
   In one terminal (Backend):
   ```bash
   cd backend
   npm run dev
   ```
   In another terminal (Frontend):
   ```bash
   cd frontend
   npm run dev
   ```

### Docker Deployment

To run the entire stack (Database, Redis, Backend API, Frontend Nginx):

```bash
docker-compose up --build -d
```

Access the application at `http://localhost:80`.

## 🌐 n8n Webhook Integration
The backend exposes a webhook endpoint specifically for n8n integration at `POST /api/webhooks/n8n`.
Payload example:
```json
{
  "eventType": "new_lead",
  "data": {
    "name": "John Webhook",
    "phone": "+123456789",
    "email": "n8n@example.com"
  }
}
```

## 🔐 Default Login (Dev Mock)
Email: `admin@agnayi.com`
Password: `admin`
