FROM nginx:alpine

WORKDIR /usr/share/nginx/html

RUN rm -f index.html

COPY index.html .

EXPOSE 80
#Expose 80 é apenas para documentar.

CMD ["nginx", "-g", "daemon off;"]