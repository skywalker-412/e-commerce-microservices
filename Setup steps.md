sudo apt update
sudo apt install openjdk-17-jdk -y

install gradle

wget https://services.gradle.org/distributions/gradle-7.6-bin.zip
sudo apt install unzip -y
unzip gradle-7.6-bin.zip
sudo mv gradle-7.6 /opt/gradle
vi ~/.bashrc
export GRADLE_HOME=/opt/gradle
export PATH=$GRADLE_HOME/bin:$PATH
source ~/.bashrc
gradle -v

build the jar file
gradle clean build     # Now it is failing because unit tests in the project are failing, not because of Gradle, Java, or Docker.

If you are not debugging application logic, just skip tests during build.
gradle clean build -x test

ll build/libs/

docker build -t cart-cna-microservice .


products-cna-microservice
requires npm 

docker build -t products-cna-microservice .         
docker build -t search-cna-microservice .       
docker build -t store-ui .         
docker build -t users-cna-microservice .

| Service                   | Suggested Host Port | Container Port |
| ------------------------- | ------------------- | -------------- |
| cart-cna-microservice     | 8081                | 8080           |
| products-cna-microservice | 8082                | 8080           |
| search-cna-microservice   | 8083                | 8080           |
| users-cna-microservice    | 8084                | 8000 or 8080   |
| store-ui                  | 3000                | 80             |


Here are the default ports for each service in your project:

users-cna-microservice: 9090
products-cna-microservice: 5000 (can be overridden by the PORT environment variable)
search-cna-microservice: 4000 (can be overridden by the PORT environment variable)
cart-cna-microservice: 8080 (based on Postman collection and common Spring Boot defaults)
store-ui: The port is not directly specified in the code, but React apps typically use 3000 by default unless changed in the start script or Dockerfile.

cart-cna-microservice:latest       d54d2febb22d        588MB          207MB        
products-cna-microservice:latest   ae4b93ec7baf        305MB           67MB         
search-cna-microservice:latest     272c44d666a4        303MB         67.1MB         
store-ui:latest                    c58cd4679a69       42.9MB         11.7MB         
users-cna-microservice:latest      e71348e010f7        277MB         79.2MB

Cart Microservice

docker run -d --name cart-service -p 8081:8080 cart-cna-microservice:latest 

Products Microservice

docker run -d --name products-cna-microservice -p 8082:8080 products-cna-microservice:latest

Search Microservice

docker run -d --name search-cna-microservice -p 8083:8080 search-cna-microservice:latest

Users Microservice

docker run -d --name users-service -p 8084:8080 users-cna-microservice:latest 

Frontend UI (React)

docker run -d --name store-ui -p 3000:80 store-ui:latest


Redis Container
docker run -d --name redis -p 6379:6379 redis:7-alpine


docker network create ecommerce-net 2>/dev/null || true && \
docker run -d --name redis --network ecommerce-net redis:7-alpine && \
docker run -d --name cart-service --network ecommerce-net -p 8081:8080 \
-e SPRING_REDIS_HOST=redis \
-e SPRING_REDIS_PORT=6379 \
cart-cna-microservice:latest && \
docker run -d --name products-service --network ecommerce-net -p 8082:5000 \
products-cna-microservice:latest && \
docker run -d --name search-service --network ecommerce-net -p 8083:4000 \
search-cna-microservice:latest && \
docker run -d --name users-service --network ecommerce-net -p 8084:9090 \
users-cna-microservice:latest && \
docker run -d --name store-ui --network ecommerce-net -p 3000:80 \
store-ui:latest

### Important: Set Frontend API URLs

Before building the store-ui Docker image, ensure your `.env` file (or build args) contains the correct backend URLs, for example:

REACT_APP_PRODCUTS_URL_BASE=http://products-service:5000/
REACT_APP_CART_URL_BASE=http://cart-service:8080/
REACT_APP_SEARCH_URL_BASE=http://search-service:4000/
REACT_APP_USERS_URL_BASE=http://users-service:9090/

This ensures the frontend can communicate with all backend services when running in Docker.


docker network create ecommerce-net 2>/dev/null || true && \
docker run -d --name mongodb --network ecommerce-net -p 27017:27017 mongo:5 && \
docker run -d --name redis --network ecommerce-net redis:7-alpine && \
docker run -d --name cart-service --network ecommerce-net -p 8081:8080 \
  -e SPRING_REDIS_HOST=redis \
  -e SPRING_REDIS_PORT=6379 \
  cart-cna-microservice:latest && \
docker run -d --name products-service --network ecommerce-net -p 8082:5000 \
  -e MONGO_URI="mongodb://mongodb:27017/productsdb" \
  -e DATABASE="productsdb" \
  products-cna-microservice:latest && \
docker run -d --name search-service --network ecommerce-net -p 8083:4000 \
  search-cna-microservice:latest && \
docker run -d --name users-service --network ecommerce-net -p 8084:9090 \
  users-cna-microservice:latest && \
docker run -d --name store-ui --network ecommerce-net -p 3000:80 \
  store-ui:latest