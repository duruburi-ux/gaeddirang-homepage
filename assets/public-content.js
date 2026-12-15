(function (root, factory) {
  const content = factory();
  if (typeof module === 'object' && module.exports) module.exports = content;
  else root.GaeddirangContent = content;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  // October archive. A published date is independent of current booking availability.
  const venue = '개띠랑책공방 · 동탄 라크몽 B동 2층 W241호';
  const booking = 'https://m.booking.naver.com/booking/6/bizes/1609502/items/';
  const common = { is_open: true, registration_verified_on: '2026-10-11',
    registration_verified_until: '2026-10-11', late_join: false, star_rating: 0,
    apply_label: '네이버 예약에서 최신 일정 확인하기', image_path: '', location: venue };
  const currentPrograms = [
    {
        "slug": "year-end-book-2026",
        "target": "좋아하는 책을 매개로 한 해를 돌아보고 싶은 분",
        "title": "책 한 권으로 돌아보는 한 해",
        "description": "한 해가 떠오르는 책 한 권을 들고 와 각자의 2026년을 돌아봐요. 꼭 올해 읽은 책이거나 완독한 책일 필요는 없어요.",
        "time_info": "2026년 12월 20일(일) 14:00–16:00",
        "benefit": "차와 다과 포함. 혼자 오셔도 좋고, 책을 챙기지 못했다면 당일 책공방에서 골라도 괜찮아요.",
        "price": "1회 10,000원",
        "instructor": "두루",
        "start_date": "2026-12-20",
        "end_date": "2026-12-20",
        "icon_emoji": "📚",
        "sort_no": -40,
        "location": "개띠랑책공방 · 동탄 라크몽 B동 2층 복도 안쪽 W241호",
        "border_color": "#285943",
        "bg_color": "#edf4eb",
        "is_open": true,
        "registration_verified_on": "2026-12-15",
        "registration_verified_until": "2026-12-15",
        "late_join": false,
        "apply_url": "https://booking.naver.com/booking/6/bizes/1609502/items/8274310/?startDate=2026-12-20",
        "apply_label": "네이버 예약 확인하기 (한국어)",
        "badge_type": "추가 신청 가능 · 책공방 DM 문의",
        "stat1_label": "참가비",
        "stat1_value": "1회 10,000원",
        "stat2_label": "참여",
        "stat2_value": "추가 신청 가능"
    },
    {
        "slug": "read-together-dec-2026",
        "target": "지정 도서 없이 읽고 싶었던 책을 함께 읽고 싶은 분",
        "title": "어떤 책이든 좋아, 같이 읽어요",
        "description": "각자 가져온 책을 45분 읽은 뒤 감정카드 한 장을 골라 마음에 남은 장면이나 문장을 나눕니다.",
        "time_info": "2026년 12월 27일(일) 10:30–12:00 · 다음 회차",
        "benefit": "지정 도서가 없어요. 최신 접수 상태는 예약 페이지에서 확인해 주세요.",
        "price": "1회 10,000원",
        "instructor": "이다솜",
        "start_date": "2026-12-27",
        "end_date": "2026-12-27",
        "icon_emoji": "📖",
        "sort_no": -29,
        "location": "개띠랑책공방 · 동탄 라크몽 B동 2층 W241호",
        "border_color": "#285943",
        "bg_color": "#edf4eb",
        "is_open": true,
        "registration_verified_on": "2026-11-27",
        "registration_verified_until": "2026-11-27",
        "late_join": false,
        "apply_url": "https://booking.naver.com/booking/6/bizes/1609502/items/8274350/?startDate=2026-12-27",
        "apply_label": "네이버 예약 확인하기 (한국어)",
        "badge_type": "네이버 예약에서 접수 상태 확인",
        "stat1_label": "참가비",
        "stat1_value": "1회 10,000원",
        "stat2_label": "일정",
        "stat2_value": "상세 안내",
        "session_dates": [
            "2026-12-27"
        ]
    },
    {
        "slug": "duru-writing-7",
        "target": "글을 쓰고 싶지만 혼자서는 자꾸 미루게 되는 분",
        "title": "두루쓰기 7기",
        "description": "두루도 자기 원고를 들고 옵니다. 각자 하고 싶은 이야기를 꺼내, 함께 원고를 쌓는 모임입니다. 몇 줄만 써도 괜찮아요.",
        "time_info": "2026년 12월 16·23·30일, 2027년 1월 6일(수) 19:30–21:00 · 원하면 21:30까지 더 쓰기",
        "benefit": "“아무도 읽지 않아도 남겨 두고 싶은 이야기가 있나요?”<br>이야기 꺼내기 → 이어 쓰기 → 다시 읽기 → 원고 모으기<br>숙제·첨삭·공개는 모두 선택입니다. <a href=\"https://duru-writing-room.duruburi.chatgpt.site/\">개인 기록실에서 쓰기</a>",
        "price": "4회 전체 40,000원",
        "instructor": "두루",
        "start_date": "2026-12-16",
        "end_date": "2027-01-06",
        "icon_emoji": "✍️",
        "sort_no": -42,
        "location": "온라인 · 네 회차 모두",
        "border_color": "#285943",
        "bg_color": "#edf4eb",
        "is_open": true,
        "registration_verified_on": "2026-12-15",
        "registration_verified_until": "2026-12-15",
        "late_join": true,
        "apply_url": "https://booking.naver.com/booking/6/bizes/1609502/items/8274180/?startDate=2026-12-16",
        "apply_label": "네이버 예약 확인하기 (한국어)",
        "badge_type": "추가 신청 가능 · 책공방 DM 문의",
        "stat1_label": "진행",
        "stat1_value": "온라인 4회",
        "stat2_label": "참여",
        "stat2_value": "추가 신청 가능"
    },
    {
        "slug": "drama-writer-3",
        "target": "내 경험을 짧은 대본으로 써보고 싶은 분",
        "title": "나도 드라마 작가 3기",
        "description": "일상에서 건져 올린 한 장면에 인물과 대사를 더하고, 짧은 대본을 1분 영상으로 옮겨 봅니다.",
        "time_info": "2026년 12월 15·22·29일, 2027년 1월 5일(화) 19:30–21:00",
        "benefit": "첫 세 번은 온라인에서 만나고 마지막 날에는 책공방에 모여요.",
        "price": "4회 전체 80,000원",
        "instructor": "이다솜",
        "start_date": "2026-12-15",
        "end_date": "2027-01-05",
        "icon_emoji": "🎬",
        "sort_no": -41,
        "location": "첫 3회 온라인 · 마지막 회차 개띠랑책공방 · 동탄 라크몽 B동 2층 복도 안쪽 W241호",
        "border_color": "#285943",
        "bg_color": "#edf4eb",
        "is_open": true,
        "registration_verified_on": "2026-12-15",
        "registration_verified_until": "2026-12-15",
        "late_join": true,
        "apply_url": "https://booking.naver.com/booking/6/bizes/1609502/items/8274321/?startDate=2026-12-15",
        "apply_label": "네이버 예약 확인하기 (한국어)",
        "badge_type": "추가 신청 가능 · 책공방 DM 문의",
        "stat1_label": "참가비",
        "stat1_value": "4회 80,000원",
        "stat2_label": "참여",
        "stat2_value": "추가 신청 가능"
    },
    {
        "slug": "walk-and-write-dec-2026",
        "target": "겨울 산책도 하고 그날의 장면을 글로 남기고 싶은 분",
        "title": "같이 걷고 같이 써요 3기",
        "description": "숲해설가 이다솜과 겨울 동탄호수공원을 걷고, 기억에 남은 풍경이나 소리를 글로 남깁니다.",
        "time_info": "2026년 12월 19·26일(토) 10:00–12:00",
        "benefit": "두 날짜 중 하루를 선택합니다.",
        "price": "1회 25,000원",
        "instructor": "이다솜 · 숲해설가",
        "start_date": "2026-12-19",
        "end_date": "2026-12-26",
        "icon_emoji": "🌿",
        "sort_no": -25,
        "location": "동탄호수공원",
        "border_color": "#285943",
        "bg_color": "#edf4eb",
        "is_open": true,
        "registration_verified_on": "2026-11-27",
        "registration_verified_until": "2026-11-27",
        "late_join": false,
        "apply_url": "https://booking.naver.com/booking/6/bizes/1609502/items/8274317/?startDate=2026-12-19",
        "apply_label": "네이버 예약 확인하기 (한국어)",
        "badge_type": "네이버 예약에서 접수 상태 확인",
        "stat1_label": "참가비",
        "stat1_value": "1회 25,000원",
        "stat2_label": "일정",
        "stat2_value": "상세 안내",
        "session_dates": [
            "2026-12-19",
            "2026-12-26"
        ]
    },
    {
        "slug": "make-my-book-second-2027",
        "target": "써둔 글이나 오래 품어온 이야기를 내 책으로 만들고 싶은 분",
        "title": "책 짓는 사이 2기: 나만의 책 만들기",
        "description": "원고를 고르고 내지와 표지를 편집해 샘플책 한 권으로 엮는 6주 수업입니다.",
        "time_info": "2027년 1월 8·15·22·29일, 2월 5·12일(금) 19:00",
        "benefit": "1·2·5회는 온라인, 3·4·6회는 책공방. 샘플책 1권 제작 지원.",
        "price": "6회 240,000원",
        "instructor": "박지현 · 아홉프레스",
        "start_date": "2027-01-08",
        "end_date": "2027-02-12",
        "icon_emoji": "📕",
        "sort_no": -24,
        "location": "온라인 · 개띠랑책공방",
        "border_color": "#285943",
        "bg_color": "#edf4eb",
        "is_open": true,
        "registration_verified_on": "2026-11-27",
        "registration_verified_until": "2026-11-27",
        "late_join": false,
        "apply_url": "https://booking.naver.com/booking/6/bizes/1609502/items/8274323/?startDate=2027-01-08",
        "apply_label": "네이버 예약 확인하기 (한국어)",
        "badge_type": "네이버 예약에서 접수 상태 확인",
        "stat1_label": "참가비",
        "stat1_value": "6회 240,000원",
        "stat2_label": "일정",
        "stat2_value": "상세 안내"
    },
    {
        "slug": "read-together-early-dec-2026",
        "title": "어떤 책이든 좋아, 같이 읽어요",
        "start_date": "2026-12-06",
        "end_date": "2026-12-09",
        "time_info": "2026년 12월 6일·9일",
        "description": "각자 고른 책을 함께 읽고 마음에 남은 대목을 나눴습니다.",
        "is_open": false,
        "sort_no": 0,
        "border_color": "#285943"
    },
    {
        "slug": "walk-and-write-2",
        "title": "같이 걷고 같이 써요 2기",
        "start_date": "2026-11-14",
        "end_date": "2026-12-05",
        "time_info": "2026년 12월 5일 마지막 모임",
        "description": "동탄호수공원을 걸으며 만난 풍경을 기록하는 모임입니다.",
        "is_open": false,
        "sort_no": 0,
        "border_color": "#285943"
    },
    {
        "slug": "heart-writing-1",
        "title": "꾸준히 마음 글쓰기 1기",
        "start_date": "2026-11-12",
        "end_date": "2026-12-03",
        "time_info": "2026년 12월 3일 마지막 모임",
        "description": "일상 속 마음을 돌아보고 자신의 언어로 기록하는 모임입니다.",
        "is_open": false,
        "sort_no": 0,
        "border_color": "#285943"
    },
    {
        "slug": "drama-writer-2",
        "title": "나도 드라마 작가 2기",
        "start_date": "2026-11-10",
        "end_date": "2026-12-08",
        "time_info": "2026년 12월 8일 마지막 모임",
        "description": "일상의 경험을 짧은 대본으로 옮기는 모임입니다.",
        "is_open": false,
        "sort_no": 0,
        "border_color": "#285943"
    }
];
  const programs = [...currentPrograms, {
    ...common, slug: 'walk-and-write-oct-2026', title: '같이 걷고<br>같이 써요',
    description: '다솜과 동탄호수공원을 걸으며 관찰하고 사진을 찍은 뒤, 책공방으로 돌아와 그날의 장면을 글로 남기는 두 시간입니다. 글 나눔은 원하는 만큼만 합니다.',
    target: '성인 · 회차별 최대 6명',
    time_info: '2026년 10월 17·24·31일(토), 22·29일(목) 중 하루 선택<br>10:00–12:00 · 휴대전화와 편한 신발을 준비해 주세요.<br>약한 비에는 우산을 쓰고 진행하며, 큰 비가 예상되면 전날 안내합니다.',
    benefit: '직접 찍은 사진 한 장 인화 · 접이식 기록지 한 장<br>공원 산책·관찰과 책공방에서의 사진·글 기록',
    price: '1회 25,000원', instructor: '다솜(이다솜) · 감정기록가·숲해설가',
    start_date: '2026-10-17', end_date: '2026-10-31',
    session_dates: ['2026-10-17', '2026-10-22', '2026-10-24', '2026-10-29', '2026-10-31'],
    badge_type: '회차별 원데이 · 예약 일정 확인',
    stat1_label: '대상', stat1_value: '성인 · 6명', stat2_label: '시간', stat2_value: '120분',
    sort_no: -4, border_color: '#285943', bg_color: '#e9f3ec', icon_emoji: '🌿✍️',
    apply_url: booking + '8106497'
  }, {
    ...common, slug: 'make-my-book-first-2026', title: '책 짓는 사이 1기:<br>나만의 책 만들기',
    description: '책의 방향을 정하고 원고·내지·표지·인쇄 파일을 준비해 샘플 책을 만드는 여섯 주 과정입니다. 원고가 완성되지 않았어도 책으로 만들고 싶은 주제가 있다면 참여할 수 있습니다.',
    target: '나만의 책을 만들어보고 싶은 분 · 정원 8명',
    time_info: '2026년 10월 30일–12월 4일 · 매주 금요일 19:00–21:00 · 총 6회<br>10/30·11/6·11/27 온라인, 11/13·11/20·12/4 책공방에서 만납니다.<br>노트북과 Photoshop·InDesign이 필요하며, 개별 구독료는 수강료에 포함되지 않습니다.',
    benefit: '샘플 책 1권 제작 지원 · 1:1 과제 피드백<br>입고나 판매를 보장하는 과정은 아닙니다.',
    price: '6주 전체 240,000원 (도구 구독료 별도)', instructor: '박지현 · 아홉프레스 대표',
    start_date: '2026-10-30', end_date: '2026-12-04',
    badge_type: '온라인·오프라인 병행 · 6주 과정',
    stat1_label: '정원', stat1_value: '8명', stat2_label: '기간', stat2_value: '6주',
    sort_no: -1, border_color: '#806c25', bg_color: '#f5f1d8', icon_emoji: '📖✂️',
    apply_url: booking + '8116481'
  }, {
    ...common, slug: 'drama-writer-oct-2026', title: '나도<br>드라마 작가',
    description: '내 감정과 기억에서 인물을 찾고 짧은 대본을 쓴 뒤, AI 이미지·클립과 편집을 더해 짧은 영상으로 만들어봅니다. 개인 경험은 공개하지 않아도 됩니다.',
    target: '내 이야기를 대본과 영상으로 만들어보고 싶은 성인 · 정원 6명',
    time_info: '2026년 10월 14·21·28일, 11월 4일(수) 19:00–21:00 · 총 4회<br>노트북을 권장하며 ChatGPT·Higgsfield 개별 구독이 필요합니다. 구독료는 수강료와 별도입니다.',
    benefit: '짧은 대본 · 30초–1분 영상 · PDF 대본집<br>첫 회차 예약으로 4회 전체에 참여하는 과정',
    price: '4회 전체 59,000원 (도구 구독료 별도)', instructor: '이다솜',
    start_date: '2026-10-14', end_date: '2026-11-04',
    badge_type: '4회 연속 과정 · 공식 예약 안내', stat1_label: '대상', stat1_value: '성인 · 6명',
    stat2_label: '기간', stat2_value: '4회', sort_no: -3,
    border_color: '#4c5894', bg_color: '#eef0fb', icon_emoji: '🎬✍️', apply_url: booking + '8106509'
  }];
  const currentNews = [
    {
      "category": "notice",
      "title": "[방문 안내] 12월 17·18일 책공방 임시휴무",
      "body": "12월 17일(목)과 18일(금)은 책공방을 쉽니다. 12월 19일(토) 오후 1시에 다시 문을 엽니다. 월요일은 정기휴무입니다. 방문 전 책공방 인스타그램(@gaeddirang0bbang)에서 운영 소식을 확인해 주세요.",
      "published_on": "2026-11-28",
      "date_label": "11.28",
      "expires_on": "2026-12-18"
    },
    {
      "category": "news",
      "title": "[12월 프로그램] 책공방에서 같이 읽고 쓰고 걸어요",
      "body": "지정 도서 없이 함께 읽는 독서 모임, 두루쓰기, 드라마 쓰기와 겨울 호수공원 산책을 준비했습니다.  모임별 일정·참가비·신청은 ‘수업·모임’의 각 카드에서 확인해 주세요.",
      "published_on": "2026-11-28",
      "date_label": "11.28",
      "expires_on": "2026-12-27"
    },
    {
      "category": "news",
      "title": "[북페어] 개띠랑 출판사, 수원 쪽지 아트북마켓 참가",
      "body": "2026년 12월 11일(금)부터 13일(일)까지, 오전 10시~오후 6시 수원메쎄에서 열리는 쪽지 아트북마켓에 개띠랑 출판사가 참여합니다. 개띠랑이 펴낸 책들을 부스에서 직접 펼쳐보실 수 있어요. 관람 안내는 행사 공식 홈페이지(artbookmarket.com)에서 확인해 주세요.",
      "published_on": "2026-11-28",
      "date_label": "11.28",
      "expires_on": "2026-12-13"
    },
    {
      "category": "news",
      "title": "[1월 책 만들기] 박지현 작가와 책 짓는 사이 2기",
      "body": "1월 8일(금) 저녁 7시부터 여섯 주 동안 박지현 작가와 내 글을 한 권의 책으로 엮어봅니다. 온라인 세 번과 책공방 세 번으로 진행하며 샘플책 한 권 제작을 지원합니다. 일정과 신청은 ‘책 짓는 사이 2기’ 카드에서 확인해 주세요.",
      "published_on": "2026-11-28",
      "date_label": "11.28",
      "expires_on": "2027-01-08"
    }
  ];
  const news = [...currentNews, {
    category: 'news', title: '[책공방 프로그램] 다솜과 나도 드라마 작가',
    published_on: '2026-10-11', date_label: '10.11', expires_on: '2026-11-04',
    body: '다솜과 내 이야기를 짧은 대본과 영상으로 만들어보는 네 번의 수업입니다. 10월 14·21·28일과 11월 4일 수요일 19:00–21:00, 개띠랑책공방에서 만납니다. 성인 정원 6명, 4회 전체 59,000원이며 첫 회차 예약으로 전체 과정에 참여합니다. 노트북을 권장하며 ChatGPT·Higgsfield 구독료는 별도입니다. 최신 접수 상태는 프로그램 카드의 네이버 예약에서 확인해 주세요.'
  }, {
    category: 'news', title: '[책공방] 감정과 키워드로 고르는 블라인드북',
    published_on: '2026-10-11', date_label: '10.11',
    body: '책공방의 10월 3일 공개 안내에서는 이다솜의 감정카드나 두루의 키워드카드에서 끌리는 말 하나를 골라, 표지를 가린 책을 만나는 블라인드북을 소개했습니다. 책공방에서는 카드를 직접 보며 고를 수 있고 스마트스토어에서도 안내를 확인할 수 있습니다. 제목을 먼저 정해 구매하는 일반 도서와 다른 방식이며, 현재 상품 구성과 판매 여부는 매장 또는 공식 스토어에서 확인해 주세요.'
  }, {
    category: 'news', title: '[운영 일정] 두루와 다솜의 도서관·평생학습 과정',
    published_on: '2026-10-11', date_label: '10.11', expires_on: '2026-11-16',
    body: '두루의 대림도서관 기록공작소 6기는 10월 15일까지, 누릴인권센터의 「내 글이 하나의 이야기가 될 때」는 11월 16일까지 운영 일정이 잡혀 있습니다. 다솜은 향남의 초등 감정 과정, 둥지나래·노을빛도서관의 AI 과정, 삼괴도서관과 장안여중의 숲 관찰 과정을 진행하는 일정입니다. 기관별 기간과 전체 회차는 프로젝트 상세에서 확인할 수 있습니다. 이 글은 운영 일정 소개이며 신규 모집이나 모든 회차의 완료를 뜻하지 않습니다.'
  }, {
    category: 'news', title: '[책공방 프로그램] 다솜과 같이 걷고 같이 써요',
    published_on: '2026-10-11', date_label: '10.11', expires_on: '2026-10-31',
    body: '10월 17·24·31일 토요일, 22·29일 목요일 중 하루를 선택해 다솜과 동탄호수공원을 걷고 책공방에서 사진과 글을 남깁니다. 성인 회차별 최대 6명, 10:00–12:00, 1회 25,000원입니다. 현재 예약 가능한 날짜와 잔여 자리는 프로그램 카드의 네이버 예약에서 확인해 주세요.'
  }, {
    category: 'news', title: '[책 만들기] 책 짓는 사이 1기 · 온라인과 책공방에서 만나요',
    published_on: '2026-10-11', date_label: '10.11', expires_on: '2026-11-27',
    body: '아홉프레스 박지현이 진행하는 여섯 주 책 만들기 과정입니다. 10월 30일부터 12월 4일까지 금요일 19:00–21:00에 온라인 세 번, 개띠랑책공방 세 번을 병행합니다. 정원 8명, 전체 240,000원이며 샘플 책 1권 제작 지원과 과제 피드백이 포함됩니다. Photoshop·InDesign 구독료는 별도이고 입고·판매를 보장하지 않습니다. 세부 일정과 최신 접수 상태는 공식 예약에서 확인해 주세요.'
  }];
  // Fallback for slow or offline catalogue requests. Mirrors the public /b/ pages.
  const catalog = [
  {
    "slug": "gaeddirang_baekbbang1",
    "title": "백빵기행 1",
    "author": "글·그림 개띠랑",
    "cat": "book",
    "img": "assets/books/gaeddirang_baekbbang1.jpg",
    "desc": "<b>“100군데 빵이 있는 곳이라면 어디든 간다!”</b><br>전국을 누비며 빵을 먹고, 보고, 기록한 개띠랑의 본격 빵 여행기입니다.<br>제주, 대전, 수원, 부산, 군산, 여수, 포항, 강릉까지! 이 책은 단순한 맛집 가이드가 아닙니다. 빵을 좋아하는 사람이 여행을 하면 어떤 기록이 남는지를 보여주는 여정의 기록입니다.",
    "price": 15000
  },
  {
    "slug": "gaeddirang_baekbbang2",
    "title": "백빵기행 2",
    "author": "글·그림 개띠랑",
    "cat": "book",
    "img": "assets/books/gaeddirang_baekbbang2.jpg",
    "desc": "<b>“빵과 함께라면 어디든 갈 수 있어!”</b><br>백빵기행 2년 차, 이번엔 서울, 경기, 인천을 넘어 경상, 전라, 강원, 제주까지 지도를 가로지릅니다.<br>2권에서는 빵만큼 중요한 존재, ‘빵연(빵이 맺어준 인연)’들이 등장합니다. 빵을 매개로 만난 사람들과의 대화, 그 깊은 온도의 기록을 담았습니다.",
    "price": 15000
  },
  {
    "slug": "dasom_all_emotions_atlas",
    "title": "모든 감정 도감",
    "author": "글·그림 이다솜",
    "cat": "book",
    "img": "assets/books/dasom_all_emotions_atlas.jpg",
    "desc": "<b>“오늘 어떤 감정이야?”</b><br>이 질문 앞에서 말이 막히는 당신을 위한 책입니다. 말로 설명되지 않던 마음의 상태를 32가지 감정의 여정으로 풀어냈습니다.<br>감정을 정의하는 것에 멈추지 않고, 독자가 자신의 감정을 발견하고 언어로 연결하도록 돕는 ‘감정 기록 에세이’입니다.",
    "price": 15000
  },
  {
    "slug": "dasom_caught_my_emotion",
    "title": "우당탕탕 잡았다, 내 감정!",
    "author": "글 이다솜 / 그림 개띠랑",
    "cat": "book",
    "img": "assets/books/dasom_caught_my_emotion.jpg",
    "desc": "<b>어느 날 감정이 몽땅 사라져버렸다?!</b><br>기쁨, 슬픔, 화, 두려움 같은 감정들을 찾아 떠나는 우당탕탕 대모험 동화입니다.<br>아이에게는 감정을 처음 만나는 장면이, 어른에게는 잊고 있던 마음을 떠올리는 시간이 됩니다. 아이와 어른이 함께 읽으며 서로의 마음을 묻고 답해보세요.",
    "price": 16000
  },
  {
    "slug": "dasom_uncomfortable_is_uncomfortable",
    "title": "이러나저러나 불편한 거야 불편한 건",
    "author": "글·그림 이다솜",
    "cat": "book",
    "img": "assets/books/dasom_uncomfortable_is_uncomfortable.jpg",
    "desc": "<b>“우리, 어떻게 같이 살아갈래?”</b><br>불안, 후회, 무기력, 질투… 외면하고 싶었던 35가지 불편한 감정들에게 건네는 질문입니다.<br>불편한 감정을 억지로 좋아하려 애쓰지 마세요. 다만 그 감정들과 어떻게 함께 살아갈지 고민하며, 나와의 관계를 다시 써 내려가는 기록 에세이입니다.",
    "price": 15000
  },
  {
    "slug": "duru_someday_want_live_well",
    "title": "어느 날 문득 잘 살고 싶어졌다",
    "author": "글 장두루 / 그림 변수빈",
    "cat": "book",
    "img": "assets/books/duru_someday_want_live_well.jpg",
    "desc": "<b>“살아내기 위해 쓰기 시작한 기록이, 나를 다시 살아가게 했다.”</b><br>우울과 무기력의 한가운데서 문득 고개를 든 ‘잘 살고 싶다’는 마음을 붙잡은 기록입니다.<br>무너진 마음이 다시 삶을 향해 기울어가는 과정을 담담히 풀어내며, 기록이 어떻게 삶을 지탱하는 힘이 되는지 보여줍니다.",
    "price": 13000
  },
  {
    "slug": "duru_toward_outside_of_depression",
    "title": "우울의 바깥을 향하며",
    "author": "글 장두루 / 그림 개띠랑",
    "cat": "book",
    "img": "assets/books/duru_toward_outside_of_depression.jpg",
    "desc": "<b>우울을 밀어내기보다, 그 바깥을 향해 한 발 내딛는 기록.</b><br>우울 속에 머물렀던 시간과, 그 바깥으로 시선을 돌리기 시작한 순간들을 포착했습니다.<br>우울을 없애야 할 문제가 아닌 함께 살아가는 과정으로 바라보며, 마음이 닿을 수 있는 세계가 여전히 존재함을 증명하는 산문집입니다.",
    "price": 13000
  },
  {
    "slug": "duru_anxiety_night_walk",
    "title": "불안과 밤 산책",
    "author": "글 장두루",
    "cat": "book",
    "img": "assets/books/duru_anxiety_night_walk.jpg",
    "desc": "<b>잠들기 전, 불안과 나란히 걷는 밤 산책.</b><br>불안, 불면, 우울 같은 밤의 마음들을 하루의 흐름에 따라 기록했습니다.<br>이 책은 해결책을 주는 처방전이 아닙니다. 오늘 하루를 버텨낸 당신에게 “같이 걷자”고 조용히 말을 거는, 밤을 건너는 기록의 동반자입니다.",
    "price": 15000
  },
  {
    "slug": "collective_breadful_day_needed",
    "title": "나에게도 빵빵한 하루가 필요해!",
    "author": "글 개띠랑·이다솜·두루 / 그림 개띠랑",
    "cat": "book",
    "img": "assets/books/collective_breadful_day_needed.jpg",
    "desc": "<b>잘 살고 싶은 마음으로 뭉친 세 사람의 하루 기록.</b><br>취향을 기록하는 개띠랑, 감정을 이해하는 다솜, 마음속 이야기를 꺼내 위로를 건네는 두루. 서로 다른 결의 세 사람이 각자의 자리에서 하루를 기록해 나갑니다.<br>서로 다른 결을 가진 세 사람이 ‘기록’으로 느슨하게 연결되며, 평범한 하루를 견디는 이들에게 다정한 응원을 건넵니다.",
    "price": 18000
  },
  {
    "slug": "collective_gray_hair_so_what",
    "title": "흰머리가 어때서!",
    "author": "글 개띠랑·이다솜·두루 / 그림 개띠랑",
    "cat": "book",
    "img": "assets/books/collective_gray_hair_so_what.jpg",
    "desc": "<b>그래, 뭐 어때! 흰머리가 어때서!</b><br>어느 날 갑자기 찾아온 흰머리, 그리고 우리 곁의 ‘흰머리 요정’ 이야기.<br>흰머리가 나기 시작한 사람, 이미 빼곡한 사람, 혹은 흰머리가 있는 누군가를 생각하는 모두에게 전하는 유쾌하고 따뜻한 공생 에세이입니다.",
    "price": 10000
  },
  {
    "slug": "dasom_32_emotion_cards",
    "title": "32가지 모든 감정 카드",
    "author": "이다솜",
    "cat": "card",
    "img": "assets/books/dasom_32_emotion_cards.jpg",
    "desc": "<b>내 안의 감정에 정확한 이름을 붙여주세요.</b><br>우리가 느끼는 대표적인 32가지 감정을 희로애락(喜怒哀樂)으로 분류해 담았습니다.<br>정확한 정의와 '마음 회복력' 지표를 통해 내 마음을 깊이 있게 이해하고 표현해보세요.",
    "price": 25000
  },
  {
    "slug": "dasom_35_uncomfortable_emotion_cards",
    "title": "35가지 불편감정카드",
    "author": "이다솜",
    "cat": "card",
    "img": "assets/books/dasom_35_uncomfortable_emotion_cards.jpg",
    "desc": "<b>불편한 마음의 이름을 찾아주는 도구.</b><br>35가지 불편한 감정을 기쁨, 노여움, 슬픔, 즐거움으로 분류하고 '불편도' 지수로 표현했습니다.<br>외면하고 싶었던 마음을 용기 있게 마주하고 건강하게 다루는 법을 연습해보세요.",
    "price": 25000
  },
  {
    "slug": "duru_check_card1",
    "title": "두루 마음 체크",
    "author": "두루",
    "cat": "card",
    "img": "assets/books/duru_check_card1.jpg",
    "desc": "<b>나를 알아가는 기록의 시작.</b><br>에세이 속 문장들이 나에게 직접 질문을 건넵니다. 감정, 일상, 과거, 현재, 미래를 탐색하며 내면을 기록해보세요.<br>질문을 따라가다 보면, 어느새 나만의 문장이 완성됩니다.",
    "price": 25000
  },
  {
    "slug": "duru_check_card2",
    "title": "두루 마음체크카드 2",
    "author": "두루",
    "cat": "card",
    "img": "assets/books/duru_check_card2.jpg",
    "desc": "<b>더 깊어진 마음 탐구 생활.</b><br>첫 번째 마음체크카드보다 더 섬세해진 질문들로 구성되었습니다.<br>나조차 몰랐던 내 마음의 깊은 곳을 두루두루 살피며, 진짜 나를 만나는 시간을 가져보세요.",
    "price": 25000
  },
  {
    "slug": "gaeddirang_bread_q_card",
    "title": "빵 질문 카드",
    "author": "개띠랑",
    "cat": "card",
    "img": "assets/books/gaeddirang_bread_q_card.jpg",
    "desc": "<b>빵 한 조각에 곁들이는 맛있는 대화.</b><br>취향, 기억, 일상, 상상, 관계라는 5가지 맛있는 주제로 구성되어 있습니다.<br>혼자만의 '혼빵' 타임에도, 친구들과의 '빵팅'에서도 어색함 없이 즐거운 대화를 이끌어냅니다.",
    "price": 25000
  }
];
  return { catalog, verified_on: '2026-12-15', programs, news };
});
