# University Course Management Interface

Frontend web application for supervisors to authenticate and manage courses through a REST API.

## Features

- Supervisor login flow with protected dashboard routes
- Create Course
- Get All Courses
- Get Course by ID
- Update Course
- Delete Course with confirmation
- User feedback with loading states and toast notifications
- Responsive Tailwind CSS interface

## Tech Stack

- React + Vite
- Tailwind CSS
- React Router
- Axios
- React Hot Toast

## Getting Started (Local)

1. Clone the repository

```bash
git clone https://github.com/Emelyne12/University-Course-Management-Interface.git
cd University-Course-Management-Interface
```

2. Install dependencies

```bash
npm install
```

3. Create environment file

```bash
cp .env.example .env
```

If you are on Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

4. Configure API endpoints in `.env`

```env
VITE_API_BASE_URL=http://localhost:3000
VITE_AUTH_LOGIN_ENDPOINT=/auth/login
VITE_COURSES_ENDPOINT=/courses
VITE_AUTH_TOKEN_STORAGE_KEY=ucm_auth_token
```

5. Run development server

```bash
npm run dev
```

## Test Login Credentials

- Email: `admin@example.com`
- Password: `adminpassword123`

## Build for Production

```bash
npm run build
npm run preview
```

## Deployment

You can deploy this app using Vercel or Netlify.

### Netlify (recommended quick method)

1. Push your code to GitHub
2. Import repository in Netlify
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Add environment variables from `.env.example`

### Vercel

1. Import repository in Vercel
2. Framework preset: Vite
3. Add environment variables from `.env.example`
4. Deploy

## Notes

- API response formats can vary across backends. The frontend handles common response wrappers (`data`, `courses`, direct array/object).
- Update `.env` to match your exact backend Swagger API paths.
