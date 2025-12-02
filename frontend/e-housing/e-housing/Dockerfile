# 1️⃣ Use Node.js base image
FROM node:22-alpine

# 2️⃣ Set working directory
WORKDIR /app

# 3️⃣ Copy package files and install dependencies
COPY package*.json ./
RUN npm install -g @angular/cli && npm install

# 4️⃣ Copy app source
COPY . .

# 5️⃣ Expose Angular dev port
EXPOSE 4200

# 6️⃣ Run Angular app bound to 0.0.0.0 and port 4200
CMD ["ng", "serve", "--host", "0.0.0.0", "--port", "4200", "--disable-host-check"]
