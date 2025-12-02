# 1. Use Node.js base image
FROM node:22-alpine

# 2. Set working directory inside the container
WORKDIR /app

# 3. Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# 4. Copy the rest of the app
COPY . .

# 5. Expose the port your app runs on
EXPOSE 8080

# 6. Run the app
CMD ["npm", "run", "dev"]
