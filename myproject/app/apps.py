# myapp/apps.py
from django.apps import AppConfig

class MyappConfig(AppConfig):          # имя класса может быть любое, но обычно совпадает с именем приложения
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'app'                     # ← ОБЯЗАТЕЛЬНО должно быть 'myapp' (точно как имя папки!)