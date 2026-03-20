import urllib.request, json
req = urllib.request.Request('http://127.0.0.1:8000/api/analyze', data=b'{"text": "I bought this and it is terrible. Broken! Do not buy!"}', headers={'Content-Type': 'application/json'})
print(json.loads(urllib.request.urlopen(req).read()))
