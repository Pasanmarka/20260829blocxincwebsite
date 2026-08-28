[미확인-플레이스홀더] 메인 배경 영상 파일 안내

이 폴더에 아래 두 파일을 배치하면 메인 페이지 배경 비디오가 자동으로 재생됩니다.
파일이 없는 동안에는 poster 이미지(/assets/img/main-poster.jpg)가 폴백으로 표시됩니다.

- main.mp4  : H.264 코덱 (호환용, 필수)
- main.webm : VP9 코덱 (압축효율용, 선택)

권장 사양:
- 용량 10MB 이하
- 해상도 720p~1080p
- 길이 15~30초 루프
- 오디오 트랙 제거 (자동재생 정책상 무음 재생됨)

인코딩 예시(ffmpeg):
  ffmpeg -i 원본.mp4 -an -vcodec libx264 -crf 28 -vf scale=1920:-2 -t 30 main.mp4
  ffmpeg -i 원본.mp4 -an -vcodec libvpx-vp9 -crf 40 -b:v 0 -vf scale=1920:-2 -t 30 main.webm
