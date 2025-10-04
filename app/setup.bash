# 1. Create project directory
mkdir school-management-system
cd school-management-system

# 2. Create backend and frontend folders
mkdir backend frontend

# 3. Initialize both projects
cd backend
npm init -y

cd ../frontend
npx create-react-app . --template typescript