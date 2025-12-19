# Onega Sign Web

**Onega Sign Web** is a frontend web application developed with [Nuxt.js](https://nuxt.com/) v2, enabling users to digitally sign documents. It interfaces with a backend API for document management, user authentication, and cryptographic signing.

## 🧰 Requirements

Ensure the following are installed before starting:

- **Node.js** (14.17.0)
- **NPM** (6.14.13) or **Yarn** (1.22.21)

## 📦 Clone the Repository

```bash
git clone git@github.com:floo-id/onega-sign-web.git
cd onega-sign-web
```

## ⚙️ Setup

1. Install dependencies:
    ```bash
    # with npm
    npm install

    # or with yarn
    yarn install
    ```

2. Configure environment variables:
    - Copy the example file:
      ```bash
      cp .env.example .env
      ```
    - Edit `.env` with your settings:
      ```env
      APP_NAME="OnegaSign"
      NODE_ENV='DEVELOPMENT'
      BASE_URL=http://localhost:8000/api/v1/signing/
      ```

## 🚀 Run the Application

```bash
# with npm
npm run dev

# or with yarn
yarn dev
```

## 🛠 Build for Production

```bash
# with npm
npm run build

# or with yarn
yarn build
```

## 🙌 Acknowledgments

- Powered by [Nuxt.js](https://nuxt.com/) v2
- Uses the Onega Sign backend API
