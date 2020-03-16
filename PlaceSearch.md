# Place Search 

## Documentação da API

[https://developers.google.com/places/web-service/search](https://developers.google.com/places/web-service/search)

<!-- ## Definindo a posição -->

<!-- Edifício Bittar III - Asa Norte, Brasília - DF, 70750-543 -->

<!-- Latitude: -15.755012 -->
<!-- Longitude: -47.893002 -->

## Raio de alcance

<!-- raio: 2000 (em metros) -->

máximo: 50 Kilometros

## Tipo de estabelecimento

type: Restricts the results to places matching the specified type. Only one type may be specified (if more than one type is provided, all types following the first entry are ignored) [Suportados](https://developers.google.com/places/web-service/supported_types)

```
accounting
airport
amusement_park
aquarium
art_gallery
atm
bakery
bank
bar
beauty_salon
bicycle_store
book_store
bowling_alley
bus_station
cafe
campground
car_dealer
car_rental
car_repair
car_wash
casino
cemetery
church
city_hall
clothing_store
convenience_store
courthouse
dentist
department_store
doctor
drugstore
electrician
electronics_store
embassy
fire_station
florist
funeral_home
furniture_store
gas_station
grocery_or_supermarket
gym
hair_care
hardware_store
hindu_temple
home_goods_store
hospital
insurance_agency
jewelry_store
laundry
lawyer
library
light_rail_station
liquor_store
local_government_office
locksmith
lodging
meal_delivery
meal_takeaway
mosque
movie_rental
movie_theater
moving_company
museum
night_club
painter
park
parking
pet_store
pharmacy
physiotherapist
plumber
police
post_office
primary_school
real_estate_agency
restaurant
roofing_contractor
rv_park
school
secondary_school
shoe_store
shopping_mall
spa
stadium
storage
store
subway_station
supermarket
synagogue
taxi_stand
tourist_attraction
train_station
transit_station
travel_agency
university
veterinary_care
zoo
```


<!-- ## Consulta -->

<!-- https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=-15.755012,-47.893002&radius=1500&type=restaurant&key=YOUR_API_KEY -->


## Preço das consultas


<!-- [https://cloud.google.com/maps-platform/pricing](https://cloud.google.com/maps-platform/pricing) -->

<!-- [[imgs/PlaceSearch/bill.png]] -->

[https://developers.google.com/maps/billing/gmp-billing#nearby-search](https://developers.google.com/maps/billing/gmp-billing#nearby-search)


[[imgs/PlaceSearch/bill.png]]

| Número de estabelecimentos | Preço em Dolar | Preço em Real (sem iof) |
|----------------------------|----------------|-------------------------|
| 1000                       | 32             | 160                     |
| 5000                       | 160            | 800                     |
| 10000                      | 320            | 1600                    |
| 20000                      | 640            | 3200                    |

* Considerando o dolar = 5 reais
* Sem considerar impostos

<!-- ## Estrutura  de uma resposta de uma consulta -->
<!-- 
```json
"icon" : "https://maps.gstatic.com/mapfiles/place_api/icons/cafe-71.png",
         "id" : "482d46536a58bae9e6ce62f10c812838ffe51045",
         "name" : "Iaga Arte Café",
         "opening_hours" : {
            "open_now" : false
         },
         "photos" : [
            {
               "height" : 4608,
               "html_attributions" : [
                  "\u003ca href=\"https://maps.google.com/maps/contrib/110764408844982933468\"\u003eDimas Silva\u003c/a\u003e"
               ],
               "photo_reference" : "CmRaAAAAUAcK_h_6ySlzsX5koA1WuSMR8a8m1ltgzKxSdwcN57THp325fbZEI0uB9X8BBXPYoqVfeFE6vcGW7N-tHKECL8tePMtfo6YCY0Ya5gWrFuG9MTUf6plGs0DcLJTEzlwYEhBzrl0ExHK7wtQx5fSei6urGhTBFLxjuap_guBMs2SLW4jFOP7PaQ",
               "width" : 2592
            }
         ],
``` -->


# Proposta 1: Dados coletados

* Não é possível pesquisar exatamente por um município. O que pode ser feito é determinar um ponto e um raio e coletar as informações dentro desse raio. Como na imagem 2.

**Obs:** É aconselhado definir os tipos dos estabelecimentos desejados, evitando sobrecarga de respostas que pode elevar o preço das consultas.

[[imgs/PlaceSearch/raio.png]]

É então retornardo as informações da localização:

```json

"icon" : "https://maps.gstatic.com/mapfiles/place_api/icons/cafe-71.png",
         "id" : "482d46536a58bae9e6ce62f10c812838ffe51045",
         "name" : "Iaga Arte Café",
         "opening_hours" : {
            "open_now" : false
         },
         "photos" : [
            {
               "height" : 4608,
               "html_attributions" : [
                  "\u003ca href=\"https://maps.google.com/maps/contrib/110764408844982933468\"\u003eDimas Silva\u003c/a\u003e"
               ],
               "photo_reference" : "CmRaAAAAUAcK_h_6ySlzsX5koA1WuSMR8a8m1ltgzKxSdwcN57THp325fbZEI0uB9X8BBXPYoqVfeFE6vcGW7N-tHKECL8tePMtfo6YCY0Ya5gWrFuG9MTUf6plGs0DcLJTEzlwYEhBzrl0ExHK7wtQx5fSei6urGhTBFLxjuap_guBMs2SLW4jFOP7PaQ",
               "width" : 2592
            }
         ],
      {
         "geometry" : {
            "location" : {
               "lat" : -15.756545,
               "lng" : -47.8919017
            },
            "viewport" : {
               "northeast" : {
                  "lat" : -15.7552617697085,
                  "lng" : -47.8905556197085
               },
               "southwest" : {
                  "lat" : -15.7579597302915,
                  "lng" : -47.8932535802915
               }
            }
         }
``` 

* Essas informações são tratadas e passadas em txt em formato que possam ser lidas mais facilmente por outros softwares.

# Proposta 2: Website

* Plataforma web que apresente as informações coletadas:

1. Gerando uma apresentação para os dados criando uma representação visual e agradável aos usuários e interessados.

2. Aumentando confiabilidade dos dados coletas por estarem expresso e bem definidos.

## 1_ Através de mapeamento da área

[[imgs/PlaceSearch/raio.png]]

## 2_ Mapas de calor

[[imgs/PlaceSearch/heatmap.png]]


