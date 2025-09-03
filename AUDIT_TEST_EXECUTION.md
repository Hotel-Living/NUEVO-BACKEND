# Audit Test Execution Guide

## Prerequisites

### 1. Node.js Dependencies
```bash
npm install --save-dev jest ts-jest @types/jest typescript
```

### 2. Environment Configuration
Create `.env.local` file in project root:
```bash
# Supabase Configuration (required for tests)
VITE_SUPABASE_URL=https://pgdzrvdwgoomjnnegkcn.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBnZHpydmR3Z29vbWpubmVna2NuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDI4Mjk0NzIsImV4cCI6MjA1ODQwNTQ3Mn0.VWcjjovrdsV7czPVaYJ219GzycoeYisMUpPhyHkvRZ0

# Test Environment (automatically detected)
NODE_ENV=test
```

## Test Execution Commands

### Option 1: Complete Audit Suite (Recommended)
```bash
# Run all validation tests with comprehensive reporting
node tests/audit/run-audit.js
```

### Option 2: Individual Test Categories
```bash
# Hotel Creation Validation
npx jest tests/audit/hotel-creation.test.ts --config=tests/audit/jest.config.js

# Availability Packages Validation  
npx jest tests/audit/availability-packages.test.ts --config=tests/audit/jest.config.js

# Supabase Storage Validation
npx jest tests/audit/supabase-storage.test.ts --config=tests/audit/jest.config.js

# Public Display Validation
npx jest tests/audit/public-display.test.ts --config=tests/audit/jest.config.js
```

### Option 3: NPM Script (after package.json update)
```bash
# Run complete audit suite
npm run audit:test

# Run with coverage report
npm run audit:coverage

# Run in watch mode for development
npm run audit:watch
```

## Expected Output

### Successful Execution
```
🔍 EXTERNAL AUDIT VALIDATION SUITE
====================================

📋 Test Plan:
1. Hotel Creation Validation
2. Availability Packages Creation
3. Supabase Storage Verification
4. Public Display Validation

🧪 Running: hotel-creation
✅ hotel-creation - PASSED (2341ms)

🧪 Running: availability-packages  
✅ availability-packages - PASSED (1892ms)

🧪 Running: supabase-storage
✅ supabase-storage - PASSED (2156ms)

🧪 Running: public-display
✅ public-display - PASSED (2678ms)

📊 AUDIT RESULTS SUMMARY
========================
Total Tests: 4
Passed: 4
Failed: 0
Duration: 9067ms
Report: tests/audit/audit-report.json

✅ AUDIT COMPLETED SUCCESSFULLY - All validations passed
🎯 The hotel-living-audit repository is ready for external audit review
```

### Generated Reports
- `tests/audit/audit-report.json` - Detailed JSON report
- `coverage/audit/` - Test coverage reports
- Console logs with validation checkpoints

## Validation Checkpoints

Each test validates:

### Hotel Creation
- ✅ Hotel registration via `submit_hotel_registration` function
- ✅ Theme and activity associations
- ✅ Data persistence verification
- ✅ RLS policy compliance

### Availability Packages
- ✅ Package creation (8/15/22/29 day durations)
- ✅ Room allocation tracking
- ✅ Occupancy mode validation (single/double)
- ✅ Price structure verification

### Supabase Storage
- ✅ Direct table access validation
- ✅ Public view accessibility
- ✅ Relationship integrity
- ✅ Security policy enforcement

### Public Display
- ✅ Approved hotel visibility
- ✅ Package availability display
- ✅ End-to-end data flow
- ✅ Complete booking cycle validation

## Troubleshooting

### Common Issues

1. **Supabase Connection Error**
   ```bash
   Error: Invalid API key or URL
   ```
   **Solution**: Verify `.env.local` contains correct Supabase credentials

2. **Jest Configuration Error**
   ```bash
   Cannot find module '@/integrations/supabase/client'
   ```
   **Solution**: Ensure TypeScript paths are configured in `jest.config.js`

3. **Permission Errors**
   ```bash
   Row Level Security policy violation
   ```
   **Solution**: Tests create authenticated users automatically - this is expected behavior

4. **Timeout Errors**
   ```bash
   Test timeout after 30000ms
   ```
   **Solution**: Increase timeout in `jest.config.js` if network is slow

### Debug Mode
```bash
# Run with verbose logging
npx jest tests/audit/ --config=tests/audit/jest.config.js --verbose --detectOpenHandles

# Run single test with debug output
NODE_ENV=test DEBUG=* npx jest tests/audit/hotel-creation.test.ts --config=tests/audit/jest.config.js
```

## Security Notes

- Tests create temporary data with unique timestamps
- All test data is automatically cleaned up
- No production data is modified
- Tests validate security policies without bypassing them
- Authentication is handled via test-specific user accounts

## External Auditor Instructions

1. Clone the `hotel-living-audit` repository
2. Switch to `feature/external-audit` branch (or `main` if migrated)
3. Install dependencies: `npm install`
4. Copy environment configuration (provided separately)
5. Run complete audit: `node tests/audit/run-audit.js`
6. Review generated `audit-report.json` for validation results
7. Verify console output shows all checkpoints passed