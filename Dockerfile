FROM node:20-alpine as build

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

# The CI template copies the correct .env file before Docker build
# So we just need to export variables from .env
RUN export $(cat .env | xargs) && npm run build

FROM nginx:1.21-alpine

EXPOSE 80

RUN rm -rf /usr/share/nginx/html/*
RUN echo "server { listen 80; root /usr/share/nginx/html; location / { try_files \$uri \$uri/ /index.html; } }" \
  > /etc/nginx/conf.d/default.conf

COPY --from=build /app/dist/ /usr/share/nginx/html

CMD ["nginx", "-g", "daemon off;"]
#####
