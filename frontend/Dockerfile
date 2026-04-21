FROM nginx:alpine

# نسخ الصفحة
COPY index.html /usr/share/nginx/html/index.html

# OpenShift بيشتغل بـ user مش root
RUN chmod -R 777 /var/cache/nginx /var/run /var/log/nginx
RUN sed -i 's/listen       80;/listen       8080;/' /etc/nginx/conf.d/default.conf

USER 1001

EXPOSE 8080
