# Contact App - Detailed Implementation Plan

## Current Status ✅
- ✅ Middleware authentication & authorization setup
- ✅ MongoDB connection with caching
- ✅ JWT auth utilities (setAuthCookie, getAuthUser)
- ✅ User & Contact models (missing userId relation in Contact)
- ✅ Basic permission checks
- ✅ Layout & home page
- ✅ Dependencies installed (bcryptjs, jsonwebtoken, mongoose)

---

## Phase 1: Fix & Enhance Core Models (PRIORITY: HIGH) 🔴

### 1.1 Update Contact Model - Add User Relationship
**Current Issue**: Contact model lacks userId reference
```typescript
// FILE: app/models/Contact.ts
// ADD: userId field to link contacts to users
```

**Action Items**:
- [ ] Add `userId: ObjectId` (required) to Contact schema
- [ ] Add index on userId for faster queries
- [ ] Update IContact interface to include userId
- [ ] Add createdBy/updatedBy timestamps

**Expected Change**:
```typescript
userId: {
  type: Schema.Types.ObjectId,
  ref: 'User',
  required: true
}
```

## Phase 2: Build Server Actions (PRIORITY: HIGH) 🔴

### 2.1 Create Auth Actions
**File**: `app/actions/auth.actions.ts`

**Required Functions**:
- [ ] `registerUser(name, email, password, phone_no, photo_url, age)` - with bcrypt hashing
- [ ] `loginUser(email, password)` - verify password & create JWT
- [ ] `logoutUser()` - clear auth cookie
- [ ] `validateEmail(email)` - check if email exists
- [ ] `getCurrentUser()` - get user from auth cookie

**Key Points**:
- Use `'use server'` directive
- Hash passwords with bcryptjs before storing
- Return proper error messages (don't expose DB details)
- Include rate limiting logic (optional but recommended)

### 2.2 Create Contact Actions
**File**: `app/actions/contact.actions.ts` (already in architecture)

**Required Functions**:
- [ ] `createContact(contactData)` - create contact for logged-in user
- [ ] `getContacts(userId)` - fetch user's contacts (members only their own)
- [ ] `getAllContacts()` - fetch all contacts (admin only)
- [ ] `getContactById(id, userId)` - fetch single contact with permission check
- [ ] `updateContact(id, userId, contactData)` - update with ownership verification
- [ ] `deleteContact(id, userId)` - delete with ownership verification

**Key Points**:
- Always verify userId for member routes
- Allow admins to access all contacts
- Return 401/403 on unauthorized access
- Validate input data before DB operations

### 2.3 Create Admin Actions
**File**: `app/actions/admin.actions.ts`

**Required Functions**:
- [ ] `getAllUsers()` - admin only, list all users
- [ ] `getUserById(id)` - admin only
- [ ] `getUsersContact` - admin only
- [ ] `updateUsersContact` - admin only
- [ ] `deactivateUser(userId)` - admin only
- [ ] `getSystemStats()` - total users, contacts, etc.

---

## Phase 3: Create Page Components (PRIORITY: HIGH) 🔴

### 3.1 Login Page (SSG)
**File**: `app/login/page.tsx`

**Features**:
- [ ] Email & password input form
- [ ] Client-side form validation
- [ ] Server action call for login
- [ ] Error message display
- [ ] Redirect to member/profile on success
- [ ] Styling with Tailwind

**Logic Flow**:
1. Form submission → validate inputs
2. Call loginUser() server action
3. On success → setAuthCookie & redirect
4. On error → show error message

### 3.2 Member Profile Page (SSR)
**File**: `app/member/profile/page.tsx`

**Features**:
- [ ] Display current user info (name, email, phone, photo)
- [ ] Edit profile button/form
- [ ] Change password form
- [ ] Logout button
- [ ] Navigate to contacts

**Key Points**:
- Use getAuthUser() to verify session
- Redirect to /login if no auth
- Show 403 if user tries to access another user's profile

### 3.3 Member Contacts Page (SSR)
**File**: `app/member/contacts/page.tsx`

**Features**:
- [ ] List all user's contacts (server-side fetch)
- [ ] Search/filter contacts
- [ ] Add new contact button
- [ ] Edit/Delete buttons per contact
- [ ] View single contact link

**Key Points**:
- Fetch only current user's contacts
- Handle empty state
- Pagination (optional for MVP)

### 3.4 Member Contact Detail Page (SSR)
**File**: `app/member/contacts/[id]/page.tsx`

**Features**:
- [ ] Display contact details
- [ ] Edit form
- [ ] Delete button
- [ ] Back to contacts link

**Key Points**:
- Verify ownership before rendering
- Handle 404 if contact not found

### 3.5 Admin Dashboard (SSR)
**File**: `app/admin/dashboard/page.tsx`

**Features**:
- [ ] System stats (users, contacts, etc.)
- [ ] Recent activity log
- [ ] Quick links to manage members
- [ ] Recent registrations

### 3.6 Admin Members List (ISR)
**File**: `app/admin/members/page.tsx`

**Features**:
- [ ] Table of all users
- [ ] Search/filter users
- [ ] User status (active/inactive)
- [ ] Role display
- [ ] Edit/deactivate actions
- [ ] Pagination

**Revalidation**: Add `revalidatePath()` in server actions

### 3.7 Admin Member Detail (ISR)
**File**: `app/admin/members/[id]/page.tsx`

**Features**:
- [ ] User profile details
- [ ] Edit user role
- [ ] Deactivate user
- [ ] View user's contacts

### 3.8 Admin Member Contacts (ISR)
**File**: `app/admin/members/[id]/contacts/page.tsx`

**Features**:
- [ ] List specific user's contacts
- [ ] Admin can view but may/may not edit
- [ ] Delete contacts option

---

## Phase 4: Build API Routes (OPTIONAL) ⚠️

**Only if needed for external integrations**

Suggested routes:
- [ ] `app/api/auth/login` (POST)
- [ ] `app/api/auth/register` (POST)
- [ ] `app/api/contacts` (GET, POST)
- [ ] `app/api/contacts/[id]` (GET, PUT, DELETE)
- [ ] `app/api/admin/users` (GET) - admin only

**Note**: Server Actions are preferred over API routes in Next.js 14+

---

## Phase 5: Environment Variables & Config

**File**: `.env.local` (create if not exists)

```env
MONGODB_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/<dbname>
JWT_SECRET=your_super_secret_jwt_key_min_32_chars
NODE_ENV=development
```

**File**: `next.config.ts` (verify)
- Ensure ISR is enabled
- Configure revalidation times

---

## Phase 6: UI Components & Styling

### Common Components (Create `app/components/`)
- [ ] `AuthForm.tsx` - reusable form for login
- [ ] `ContactCard.tsx` - contact display card
- [ ] `ContactForm.tsx` - add/edit contact form
- [ ] `Navbar.tsx` - navigation with user menu
- [ ] `Sidebar.tsx` - admin navigation
- [ ] `LoadingSpinner.tsx` - loading indicator
- [ ] `ErrorAlert.tsx` - error message display
- [ ] `ConfirmDialog.tsx` - deletion confirmation

### Styling
- [ ] Extend Tailwind config in `globals.css`
- [ ] Create utility classes for consistency
- [ ] Add responsive design for mobile
- [ ] Dark mode support (optional)

---

## Phase 7: Error Handling & Validation

### Input Validation
- [ ] Email format validation
- [ ] Password strength rules (8+ chars, mix of cases, numbers)
- [ ] Phone number format validation
- [ ] Name length validation
- [ ] Age range validation (if required)

### Error Handling
- [ ] Try-catch in all server actions
- [ ] Custom error messages for users
- [ ] Logging for debugging (consider Winston/Pino)
- [ ] 400, 401, 403, 404, 500 error pages

### Security
- [ ] CSRF protection (Next.js built-in)
- [ ] Rate limiting on auth endpoints
- [ ] Sanitize all inputs
- [ ] SQL injection prevention (Mongoose handles)
- [ ] XSS prevention (React handles)

---

## Phase 8: Testing & Deployment

### Testing (Optional but recommended)
- [ ] Unit tests for auth logic
- [ ] Integration tests for server actions
- [ ] E2E tests for user flows (Cypress/Playwright)

### Deployment
- [ ] Set up environment variables in production
- [ ] Test ISR revalidation in production
- [ ] Monitor middleware performance
- [ ] Set up error tracking (Sentry)

---

## Implementation Order (Recommended)

```
1. Fix Contact Model (add userId) ⏱️ 15 mins
2. Create Auth Actions ⏱️ 45 mins
3. Create Contact Actions ⏱️ 30 mins
4. Create Auth Pages (login, profile) ⏱️ 60 mins
5. Create Member Contact Pages ⏱️ 60 mins
6. Create UI Components ⏱️ 90 mins
7. Create Admin Pages ⏱️ 90 mins
8. Create Admin Actions ⏱️ 30 mins
9. Testing & Bug Fixes ⏱️ 120 mins
10. Deployment ⏱️ 30 mins
```

**Total Estimated Time**: ~6-8 hours

---

## Quick Checklist for Next Step

- [ ] Update Contact.ts model with userId
- [ ] Create `app/actions/` directory
- [ ] Start with auth.actions.ts (register/login)
- [ ] Build login page
- [ ] Test login flow end-to-end
- [ ] Create contact CRUD actions
- [ ] Build contact pages

---

## Notes

✨ **Strengths of Current Setup**:
- Clean middleware architecture
- Proper DB connection caching
- Good model structure
- JWT + cookie auth pattern

⚠️ **Areas to Address**:
- Contact model missing userId (critical)
- No validation layer yet
- Admin actions not started
- UI components not built yet
- No error handling pages

🎯 **Best Practices to Follow**:
- Always verify user ID in server actions
- Use `revalidatePath()` for ISR updates
- Implement proper error boundaries
- Keep server actions focused (single responsibility)
- Use TypeScript strictly (no `any` types)
