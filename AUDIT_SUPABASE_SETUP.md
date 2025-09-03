# Audit Repository Supabase Configuration

## ⚠️ CRITICAL: Isolated Database Setup

The `hotel-living-audit` repository MUST use a completely separate Supabase project from production.

## Current Status
- **Production Supabase**: `pgdzrvdwgoomjnnegkcn` (DO NOT USE)
- **Audit Supabase**: `[NEW_PROJECT_ID]` (TO BE CREATED)

## Setup Instructions

### 1. Create New Supabase Project
1. Go to https://supabase.com/dashboard
2. Click "New Project"
3. Name: `hotel-living-audit` 
4. Choose organization and region
5. Generate a strong database password
6. Wait for project creation to complete

### 2. Get Project Credentials
From your new project dashboard, collect:
- **Project URL**: `https://[NEW_PROJECT_ID].supabase.co`
- **Anon Key**: Found in Settings > API
- **Service Role Key**: Found in Settings > API (keep secret!)

### 3. Update Environment Configuration
Replace the content in `.env` and `.env.example` with your new project credentials.

### 4. Database Schema Setup
The new project will be empty. You'll need to:
1. Copy the database schema from production (structure only, no data)
2. Apply the schema to the new audit project
3. Verify tables are created correctly

## Security Verification Checklist
- [ ] New Supabase project created
- [ ] Environment variables updated to new project
- [ ] No references to `pgdzrvdwgoomjnnegkcn` remain
- [ ] Audit tests connect only to new project
- [ ] Production database is completely isolated

## Database Schema Requirements
The audit project needs these tables for tests:
- `profiles`
- `hotels` 
- `availability_packages`
- `themes`
- `activities`
- `hotel_themes`
- `hotel_activities`

## Test Data Isolation
All audit tests will:
- Create temporary test data
- Clean up after themselves
- Never affect production data
- Use isolated test users and hotels