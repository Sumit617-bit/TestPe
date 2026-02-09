# FROM ubuntu:22.04
# RUN apt-get update && apt-get install -y
# RUN apt install sudo
# RUN sudo apt update 
# RUN sudo apt install nodejs 



# WORKDIR /app/
# COPY . . 
# RUN sudo npm install
# EXPOSE 8000
# CMD [ "node","index" ]


FROM node:18 as builder

WORKDIR /build

COPY package*.json .
COPY Data.json . 
RUN npm install

COPY src/ src/
