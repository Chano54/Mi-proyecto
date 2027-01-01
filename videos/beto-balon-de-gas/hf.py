# Pase corto (vence solo) para que el generador cuente el cupo de la cuenta. Nunca se imprime ni se guarda.
import json,urllib.request
from gradio_client import Client
def cliente(space,host):
    d=json.load(urllib.request.urlopen(f'https://huggingface.co/api/spaces/{space}/jwt',timeout=20))
    return Client(host,verbose=False,headers={'authorization':'Bearer '+d['accessToken'],'x-hf-authorization':'Bearer '+d['accessToken']})
