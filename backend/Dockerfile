# بنبدأ من image جاهزة فيها Node.js
FROM node:18-alpine

# مجلد الشغل جوا الـ container
WORKDIR /app

# نسخ الـ package.json الأول
COPY package.json .

# تثبيت الـ dependencies
RUN npm install

# نسخ باقي الكود
COPY . .

# OpenShift بيشتغل بـ user مش root - مهم جداً!
RUN chown -R node:node /app
USER node

# الـ port اللي هيشتغل عليه
EXPOSE 3000

CMD ["node", "server.js"]
