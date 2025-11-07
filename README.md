# 📝 NoteSpace – Online Notes Keeper

NoteSpace is a simple, elegant online notes keeper built with *React, **Vite, and **Tailwind CSS*.  
It allows you to create, view, and save notes directly to the cloud using *JSONBin.io* for secure JSON storage.

---

## 🚀 Features

- 🧠 Create, edit, and manage personal notes  
- ☁ Cloud synchronization using [JSONBin.io](https://jsonbin.io)  
- 💾 Persistent storage across sessions  
- 🎨 Clean and responsive UI with Tailwind CSS  
- ⚙ Environment variables for secure API keys  

---

## 🛠 Tech Stack

- *Frontend:* React (Vite)
- *Styling:* Tailwind CSS
- *Backend (Storage):* JSONBin.io API
- *Package Manager:* pnpm

---

## 📦 Installation & Setup

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/yourusername/notespace.git
cd notespace

2️⃣ Install Dependencies
pnpm install

3️⃣ Setup Environment Variables
Create a file named .env in the project root (same level as package.json):

VITE_JSONBIN_URL=https://api.jsonbin.io/v3/b/<your_bin_id>
VITE_JSONBIN_KEY=$2a$10$your_master_key_here

⚠ Important Notes:

Do not use quotes around URLs or keys.
Your JSONBin bin must be initialized with:
{ "notes": [] }
The bin should be Private, not Public.
The key must be your X-Master-Key, found in JSONBin’s API Keys section.

▶ Run the App
Start the development server:
pnpm run dev
Then open your browser at:
👉 http://localhost:5173