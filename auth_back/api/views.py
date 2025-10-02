from .models import Note
from rest_framework.response import Response
from .serializers import NoteSerializer, UserSerializer
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

# Create your views here.


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def getdata(request):
    user = request.user
    note = Note.objects.filter(owner = user)
    serializer = NoteSerializer(note, many=True)
    return Response(serializer.data)


class CustomTokenObtainPairView(TokenObtainPairView):
    def post(self, request, *args, **kwargs):

        try:
            response = super().post(request, *args, **kwargs)
            token= response.data
            access_token = token['access']
            refresh_token = token['refresh']
            res = Response()
            res.data = {'Success':True}
            res.set_cookie(
                key='access_token',
                value=access_token,
                httponly=True,
                secure=True,
                path='/',
                samesite='None'
            )
            res.set_cookie(
                key='refresh_token',
                value=refresh_token,
                httponly=True,
                secure=True,
                path='/',
                samesite='None'
            )
            return res
        except Exception as e:
            return Response({'Success':False,'error':str(e)})
        
class CustomTokenRefreshView(TokenRefreshView):
    def post(self, request, *args, **kwargs):
        try:
            refresh_token = request.COOKIES.get('refresh_token')
            request.data['refresh'] = refresh_token
            response = super().post(request, *args, **kwargs)
            token = response.data
            access_token = token['access']
            res = Response()
            res.data = {'Refreshes':True}
            res.set_cookie(
                key='access_token',
                value=access_token,
                httponly=True,
                secure=True,
                path='/',
                samesite='None'
            )
            return res
        except Exception as e:
            return Response({'Refreshed':False,'error':str(e)})
        

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def logout(request):
    try:
        res = Response()
        res.delete_cookie('access_token', path='/', samesite='None')
        res.delete_cookie('refresh_token',path='/',samesite = 'None')
        res.data = {'success':True}
        return res
    except Exception as e:
        return Response({'Success':False,'error':str(e)})
    
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def is_authenticated(request):
    return Response({"success":True})


@api_view(['POST'])
@permission_classes([AllowAny])
def Register(request):
    serializer = UserSerializer(data = request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)
    return Response(serializer.error)