# jango_001

пет проект на jango и react. база данных postgreSQL. разрабатываю на компьютере с kali linux. предполагается, что приложение имеет свой сайт в интернете с информацией и описанием приложения. на сайте регистрируется пользователь. после чего пользователь попадает в приложение на react.

установлен swagger для jango через drf_spectacular. установлен RestApi для jango через djangorestframework. 

App_Jango_01 - корневая папка. далее идут три папки: backend, frontend и db. в папке backend находится код jango, также в неё установлен venv. в папке backend есть папка templates с разделами сайта и папка static со статическими данными. в папке db находится база данных. в папке frontend находятся папки site с кодом для сайта и react с кодом из create react app для приложение на react. в папке site есть свой package.json, папка src с файлами  js и css для сайта.

backend/
├── manage.py
├── config/            # или как называется ваш проект
│   ├── settings.py
│   ├── urls.py        # корневой urls
│   └── ...
├── api/               # ваше приложение
│   ├── __init__.py
│   ├── models.py      # модель (M) — не трогаем, берём готового User
│   ├── views.py       # контроллер (C) — ручка
│   ├── serializers.py # сериализатор — валидация и сохранение
│   └── urls.py        # маршруты ручек
├── templates/
│   └── register.html  # представление (V) — уже есть

5432 - порт для базы данных.

8000 - порт для бекенда. у бекенда есть две страницы. main.html - основная страница и register.html - страница регистрации в приложении react.

3000 - порт для приложения на react.

8080 - порт для сайта. на сайте доступна одна страница index.html.

в корневой директории App_Jango_01 есть gitignore. 

есть докер. в папке backend есть dockerfile и dockerignore. в папке frontend\react есть dockerfile и dockerignore. в папке frontend\site есть dockerfile. в корневой директории App_Jango_01 лежит docker-compose.yml.  

sudo docker compose up --build - билд проекта.
sudo docker compose up --watch - dev режим.