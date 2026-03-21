#	myapp/urls.py
from	django.urls	import	path
from	.views	import	TaskListView,	TaskCreateView,	TaskUpdateView,	TaskDeleteView
urlpatterns	=	[
				path('',	TaskListView.as_view(),	name='task-list'),
				path('create/',	TaskCreateView.as_view(),	name='task-create'),
				path('<int:pk>/update/',	TaskUpdateView.as_view(),	name='task-update'),
				path('<int:pk>/delete/',	TaskDeleteView.as_view(),	name='task-delete'),
]
#	myproject/urls.py
from	django.contrib	import	admin
from	django.urls	import	path,	include
urlpatterns	=	[
				path('admin/',	admin.site.urls),
				path('',	include('myapp.urls')),
]