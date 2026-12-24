# 조슈아트리 캠핑 여행

지도를 보며 일정을 같이 짜는 페이지예요. 같이 편집하려면 초대 링크가 필요해요.

지도 © OpenStreetMap 기여자, 위성사진 Esri. 경로 OSRM. 사진 출처는 페이지 맨 아래에 있어요.

저장은 수족관 앱과 같은 Firebase 프로젝트를 쓰고, Firestore 규칙에 아래가 있어야 해요.

```
match /trips/{tripId}/{col}/{docId} {
  allow read, delete: if tripId.size() >= 20 && col in ['items', 'checks', 'extras'];
  allow create, update: if tripId.size() >= 20 && col in ['items', 'checks', 'extras']
    && request.resource.data.size() <= 10;
}
```
