from django.urls import path
from .views import getdata, CustomTokenObtainPairView, CustomTokenRefreshView, logout,Register,is_authenticated

urlpatterns = [
    path('getdata/',getdata,name='getdata'),
    path('api/token/', CustomTokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/token/refresh/', CustomTokenRefreshView.as_view(), name='token_refresh'),
    path('logout/',logout, name='logout'),
    path('authenticated/', is_authenticated,name='is_authenticated' ),
    path('register/',Register, name='Register')
]