import { useEffect, useMemo, useRef, useState } from "react";

type Category = "고전문학" | "청소년" | "에세이" | "시집";
type Book = {
  id: number;
  title: string;
  author: string;
  category: Category;
  description: string;
  cover: string;
  coverNote: string;
  sourceUrl: string;
  badge?: string;
};

const categories: { name: Category; description: string; number: string }[] = [
  { name: "고전문학", description: "시간을 건너온 이야기", number: "01" },
  { name: "청소년", description: "새로운 시선으로 자라는 마음", number: "02" },
  { name: "에세이", description: "다정한 시선으로 오늘을", number: "03" },
  { name: "시집", description: "천천히 오래 머무는 문장", number: "04" },
];

const books: Book[] = [
  {
    id: 1,
    title: "데미안",
    author: "헤르만 헤세 · 옮김 전영애",
    category: "고전문학",
    description: "내면의 빛과 어둠을 통과하며 자기만의 삶을 찾아가는 성장소설.",
    cover: "classic",
    coverNote: "A STORY OF GROWING",
    sourceUrl: "https://minumsa.minumsa.com/book/1713/",
    badge: "민음사 세계문학",
  },
  {
    id: 2,
    title: "변신, 시골의사",
    author: "프란츠 카프카 · 옮김 전영애",
    category: "고전문학",
    description: "기이한 사건과 낯선 변화를 통해 인간의 불안과 단절을 비추는 단편들.",
    cover: "metamorphosis",
    coverNote: "STRANGE, FAMILIAR WORLDS",
    sourceUrl: "https://minumsa.minumsa.com/book/1674/",
  },
  {
    id: 3,
    title: "동물 농장",
    author: "조지 오웰 · 옮김 도정일",
    category: "고전문학",
    description: "농장의 혁명이 새로운 권력으로 바뀌는 과정을 그린 풍자 우화.",
    cover: "olive",
    coverNote: "A FABLE OF POWER",
    sourceUrl: "https://minumsa.minumsa.com/book/37870/",
    badge: "민음사 세계문학",
  },
  {
    id: 4,
    title: "도리언 그레이의 초상 1890",
    author: "오스카 와일드 · 옮김 임슬애",
    category: "고전문학",
    description: "아름다움과 욕망을 좇는 청년의 초상으로 쾌락과 양심을 묻습니다.",
    cover: "night",
    coverNote: "A PORTRAIT IN SHADOW",
    sourceUrl: "https://minumsa.minumsa.com/book/36779/",
  },
  {
    id: 5,
    title: "골렘",
    author: "구스타프 마이링크 · 옮김 김재혁",
    category: "고전문학",
    description: "프라하의 전설과 신비로운 환상이 얽혀드는 도시 문학.",
    cover: "mist",
    coverNote: "A PRAGUE MYSTERY",
    sourceUrl: "https://minumsa.minumsa.com/book/31286/",
    badge: "환상문학",
  },
  {
    id: 6,
    title: "필경사 바틀비·선원 빌리 버드",
    author: "허먼 멜빌 · 옮김 이삼출",
    category: "고전문학",
    description: "규칙과 양심 사이에서 흔들리는 개인을 다룬 멜빌의 두 작품.",
    cover: "sand",
    coverNote: "TWO TALES BY MELVILLE",
    sourceUrl: "https://minumsa.minumsa.com/book/29018/",
  },
  {
    id: 7,
    title: "모범소설 1",
    author: "미겔 데 세르반테스 · 옮김 박철",
    category: "고전문학",
    description: "인물들의 선택과 우연을 따라 인간 사회를 들여다보는 단편집.",
    cover: "coral",
    coverNote: "NOVELAS EJEMPLARES",
    sourceUrl: "https://minumsa.minumsa.com/book/39163/",
  },
  {
    id: 8,
    title: "모범소설 2",
    author: "미겔 데 세르반테스 · 옮김 박철",
    category: "고전문학",
    description: "재치 있는 이야기 속에 사랑과 자유, 당시 사회의 풍경을 담았습니다.",
    cover: "blue",
    coverNote: "NOVELAS EJEMPLARES",
    sourceUrl: "https://minumsa.minumsa.com/book/39165/",
  },
  {
    id: 9,
    title: "매머드와 얼음땡",
    author: "대산청소년문학상 수상 작가들",
    category: "청소년",
    description: "청소년 창작자들의 시와 소설로 관계와 사회를 바라보는 작품집.",
    cover: "youth",
    coverNote: "YOUNG WRITERS, NEW WORLDS",
    sourceUrl: "https://minumsa.minumsa.com/book/35976/",
    badge: "2025 수상 작품집",
  },
  {
    id: 10,
    title: "용고기는 안 먹어요",
    author: "대산청소년문학상 수상 작가들",
    category: "청소년",
    description: "시와 소설 30편에 학교, 가족, 미래를 향한 청소년의 시선을 담았습니다.",
    cover: "stars",
    coverNote: "YOUNG WRITERS, NEW VOICES",
    sourceUrl: "https://minumsa.minumsa.com/book/30742/",
    badge: "2024 수상 작품집",
  },
  {
    id: 11,
    title: "설탕으로 만든 영구치",
    author: "대산청소년문학상 수상 작가들",
    category: "청소년",
    description: "가족과 관계, 성장의 순간을 청소년 작가들의 시와 소설로 만납니다.",
    cover: "mint",
    coverNote: "YOUNG WRITERS, NEW VOICES",
    sourceUrl: "https://minumsa.minumsa.com/book/21513/",
  },
  {
    id: 12,
    title: "가죽 구두 안드로이드",
    author: "차여경·이혜지 외",
    category: "청소년",
    description: "청소년 문학상 수상작에 또래의 고민과 타인을 향한 마음을 담았습니다.",
    cover: "rust",
    coverNote: "YOUNG WRITERS, NEW VOICES",
    sourceUrl: "https://minumsa.minumsa.com/book/2455/",
  },
  {
    id: 13,
    title: "김원중 교수의 청소년을 위한 사기",
    author: "김원중",
    category: "청소년",
    description: "사마천의 역사에서 고른 인물과 사건으로 고전의 지혜를 살펴봅니다.",
    cover: "amber",
    coverNote: "A CLASSIC, MADE ACCESSIBLE",
    sourceUrl: "https://minumin.minumsa.com/book/127/",
    badge: "청소년 인문",
  },
  {
    id: 14,
    title: "김치: 웃으라는 말 대신에 우리는",
    author: "황선우",
    category: "에세이",
    description: "김치와 식탁의 기억을 통해 뿌리, 돌봄, 함께 살아가는 마음을 돌아봅니다.",
    cover: "essay",
    coverNote: "A TABLE OF STORIES",
    sourceUrl: "https://semicolon.minumsa.com/book/1273/",
    badge: "띵 시리즈",
  },
  {
    id: 15,
    title: "콩: 사랑을 쓰려거든 콩으로 쓰세요",
    author: "봉태규",
    category: "에세이",
    description: "콩이라는 익숙한 식재료에서 발견한 취향과 일상의 이야기를 엮었습니다.",
    cover: "olive",
    coverNote: "SMALL THINGS, BIG LOVE",
    sourceUrl: "https://semicolon.minumsa.com/book/1261/",
    badge: "띵 시리즈",
  },
  {
    id: 16,
    title: "낮술, 낭독",
    author: "이정화·이한솔·신새벽",
    category: "에세이",
    description: "낮술과 낭독을 매개로 책과 사람, 일상의 순간을 나눕니다.",
    cover: "coral",
    coverNote: "READ, SIP, REMEMBER",
    sourceUrl: "https://semicolon.minumsa.com/book/1230/",
  },
  {
    id: 17,
    title: "열심히 대충 쓰는 사람",
    author: "윤덕원",
    category: "에세이",
    description: "쓰고 살아가는 일에 대한 솔직하고 유쾌한 생각을 담은 에세이.",
    cover: "sand",
    coverNote: "NOTES ON MAKING THINGS",
    sourceUrl: "https://semicolon.minumsa.com/book/1212/",
  },
  {
    id: 18,
    title: "사랑 대신 투쟁 대신 복수 대신",
    author: "심미섭",
    category: "에세이",
    description: "관계와 갈등의 언어를 되짚으며 더 나은 연결의 가능성을 모색합니다.",
    cover: "night",
    coverNote: "WORDS FOR ANOTHER WAY",
    sourceUrl: "https://banbi.minumsa.com/book/448/",
  },
  {
    id: 19,
    title: "과일: 여름이 긴 것은 수박을 많이 먹으라는 뜻이다",
    author: "쩡찌",
    category: "에세이",
    description: "과일을 좋아하는 마음에서 계절의 감각과 소소한 기쁨을 발견합니다.",
    cover: "mint",
    coverNote: "A LITTLE TASTE OF SUMMER",
    sourceUrl: "https://semicolon.minumsa.com/book/1190/",
    badge: "띵 시리즈",
  },
  {
    id: 20,
    title: "영감의 공간",
    author: "김겨울·미깡·민혜원 외",
    category: "에세이",
    description: "여러 창작자가 영감을 얻는 장소와 작업의 순간을 들려줍니다.",
    cover: "lilac",
    coverNote: "WHERE IDEAS BEGIN",
    sourceUrl: "https://semicolon.minumsa.com/book/1187/",
  },
  {
    id: 21,
    title: "나의 미국 인문 기행",
    author: "서경식 · 옮김 최재혁",
    category: "에세이",
    description: "미국의 장소와 예술을 걸으며 역사와 사회를 함께 읽는 기행 에세이.",
    cover: "blue",
    coverNote: "A JOURNEY THROUGH IDEAS",
    sourceUrl: "https://banbi.minumsa.com/book/411/",
  },
  {
    id: 22,
    title: "오르페우스에게 바치는 소네트",
    author: "라이너 마리아 릴케 · 옮김 김재혁",
    category: "시집",
    description: "신화 속 오르페우스를 통해 사랑, 상실, 예술의 언어를 탐구하는 연작시.",
    cover: "plum",
    coverNote: "SONNETS TO ORPHEUS",
    sourceUrl: "https://minumsa.minumsa.com/book/38068/",
    badge: "세계시인선",
  },
  {
    id: 23,
    title: "나는 나의 삶을 살고 있습니다",
    author: "라이너 마리아 릴케 · 옮김 김재혁",
    category: "시집",
    description: "자신의 내면과 삶을 향한 릴케의 시선을 만나는 시집.",
    cover: "mist",
    coverNote: "POEMS BY RAINER MARIA RILKE",
    sourceUrl: "https://minumsa.minumsa.com/book/32170/",
    badge: "세계시인선",
  },
  {
    id: 24,
    title: "이 시는 누워 있고 일어날 생각을 안 한다",
    author: "임지은",
    category: "시집",
    description: "익숙한 일상을 낯선 언어와 재치 있는 시선으로 비트는 시집.",
    cover: "coral",
    coverNote: "POEMS BY LIM JI-EUN",
    sourceUrl: "https://minumsa.minumsa.com/book/27850/",
  },
  {
    id: 25,
    title: "몸과 마음을 산뜻하게",
    author: "정재율",
    category: "시집",
    description: "몸과 마음이 경험하는 감각을 맑고 섬세한 언어로 펼쳐 보입니다.",
    cover: "mint",
    coverNote: "POEMS BY JUNG JAE-YUL",
    sourceUrl: "https://minumsa.minumsa.com/book/22239/",
  },
  {
    id: 26,
    title: "캣콜링",
    author: "이소호",
    category: "시집",
    description: "여성으로 살아가는 경험과 감정을 강렬한 시어로 드러내는 시집.",
    cover: "rust",
    coverNote: "POEMS BY LEE SO-HO",
    sourceUrl: "https://minumsa.minumsa.com/book/14300/",
  },
  {
    id: 27,
    title: "내가 사랑하는 나의 새 인간",
    author: "김복희",
    category: "시집",
    description: "사랑과 감각, 존재를 낯선 이미지로 다시 바라보는 시편들.",
    cover: "lilac",
    coverNote: "POEMS BY KIM BOK-HEE",
    sourceUrl: "https://minumsa.minumsa.com/book/12965/",
  },
  {
    id: 28,
    title: "사람은 모두 울고 난 얼굴",
    author: "이상협",
    category: "시집",
    description: "감정이 지나간 자리에 남는 얼굴과 기억을 따라가는 시집.",
    cover: "blue",
    coverNote: "POEMS BY LEE SANG-HYEOP",
    sourceUrl: "https://minumsa.minumsa.com/book/12654/",
  },
  {
    id: 29,
    title: "조이와의 키스",
    author: "배수연",
    category: "시집",
    description: "관계의 순간과 상상력을 섬세하고 경쾌한 리듬으로 펼쳐냅니다.",
    cover: "amber",
    coverNote: "POEMS BY BAE SU-YEON",
    sourceUrl: "https://minumsa.minumsa.com/book/12166/",
  },
  {
    id: 30,
    title: "탐험과 소년과 계절의 서",
    author: "안웅선",
    category: "시집",
    description: "탐험과 소년, 계절의 이미지를 따라 새로운 풍경을 만나는 시집.",
    cover: "sand",
    coverNote: "POEMS BY AN UNG-SEON",
    sourceUrl: "https://minumsa.minumsa.com/book/11893/",
  },
];

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M4.5 10h10m-4-4 4 4-4 4" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <circle cx="8.8" cy="8.8" r="5.6" />
      <path d="m13 13 4 4" />
    </svg>
  );
}

function App() {
  const [selectedCategory, setSelectedCategory] = useState<Category | "전체">(
    "전체",
  );
  const [search, setSearch] = useState("");
  const [favorites, setFavorites] = useState<number[]>([]);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const visibleBooks = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();
    return books.filter((book) => {
      const matchesCategory =
        selectedCategory === "전체" || book.category === selectedCategory;
      const matchesSearch =
        !query ||
        `${book.title} ${book.author} ${book.category}`
          .toLocaleLowerCase()
          .includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [search, selectedCategory]);

  useEffect(() => {
    function focusSearch(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
    }

    window.addEventListener("keydown", focusSearch);
    return () => window.removeEventListener("keydown", focusSearch);
  }, []);

  function toggleFavorite(id: number) {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((favoriteId) => favoriteId !== id)
        : [...current, id],
    );
  }

  return (
    <div className="site-shell">
      <div className="announcement">
        <span className="announcement-dot" />
        오늘의 마음에 어울리는 책을 만나보세요
        <span className="announcement-divider">·</span>
        <a href="#books">책 구경하기</a>
        <ArrowIcon />
      </div>

      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="물결책방 홈">
          <span className="wordmark-mark" aria-hidden="true">
            물
          </span>
          <span>
            물결책방
            <small>WAVE BOOKS</small>
          </span>
        </a>

        <nav className="main-nav" aria-label="주요 메뉴">
          <a className="nav-active" href="#books">
            책 둘러보기
          </a>
          <a href="#categories">책의 갈래</a>
          <a href="#about">책방 이야기</a>
        </nav>

        <label className="search-box">
          <SearchIcon />
          <span className="visually-hidden">책 제목, 작가, 분야 검색</span>
          <input
            ref={searchInputRef}
            type="search"
            placeholder="어떤 책을 찾으세요?"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <kbd>Ctrl K</kbd>
        </label>
      </header>

      <main id="home">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="sunrise-mark" />
              YOUR LITTLE BOOKSHOP BY THE SEA
            </p>
            <h1 id="hero-title">
              아침 바다처럼
              <br />
              <span>마음이 맑아지는</span>
              <br />
              책 한 권
            </h1>
            <p className="hero-description">
              파도가 천천히 밀려오듯, 좋은 문장도
              <br className="desktop-break" /> 우리 곁에 잔잔히 머물러요.
              오늘의 당신에게
              <br className="desktop-break" /> 꼭 맞는 이야기를 찾아보세요.
            </p>
            <a className="primary-link" href="#books">
              책 만나러 가기 <ArrowIcon />
            </a>
            <div className="hero-note">
              <span className="note-line" />
              <span>천천히 둘러봐도 괜찮아요</span>
            </div>
          </div>

          <div className="hero-art" aria-label="아침 햇살이 비치는 바다 풍경">
            <div className="art-sun" />
            <div className="art-cloud art-cloud-one" />
            <div className="art-cloud art-cloud-two" />
            <div className="art-sea sea-back" />
            <div className="art-sea sea-front" />
            <div className="art-shore" />
            <div className="hero-art-label">
              <span className="label-sparkle">✳</span>
              <span>
                <strong>오늘의 추천</strong>
                <small>햇살이 좋은 날 펼치고 싶은 책</small>
              </span>
              <a href="#books" aria-label="오늘의 추천 책 둘러보기">
                <ArrowIcon />
              </a>
            </div>
            <div className="art-caption">
              <span>09:12 AM</span>
              <span>바다의 작은 서재</span>
            </div>
          </div>
        </section>

        <section className="category-section" id="categories">
          <div className="section-heading">
            <div>
              <p className="eyebrow">A SHELF FOR EVERY MOOD</p>
              <h2>어떤 이야기가 궁금한가요?</h2>
            </div>
            <p className="section-aside">
              지금 마음이 향하는 곳부터
              <br />
              천천히 골라보세요.
            </p>
          </div>
          <div className="category-grid">
            {categories.map((category) => (
              <button
                className={`category-card${selectedCategory === category.name ? " category-selected" : ""}`}
                key={category.name}
                onClick={() => {
                  setSelectedCategory(category.name);
                  document
                    .getElementById("books")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                type="button"
              >
                <span className="category-number">{category.number}</span>
                <span className="category-copy">
                  <strong>{category.name}</strong>
                  <small>{category.description}</small>
                  <small className="category-total">
                    {books.filter((book) => book.category === category.name).length}권
                  </small>
                </span>
                <span className="category-arrow">
                  <ArrowIcon />
                </span>
              </button>
            ))}
          </div>
        </section>

        <section className="books-section" id="books">
          <div className="section-heading books-heading">
            <div>
              <p className="eyebrow">THIRTY BOOKS TO WANDER THROUGH</p>
              <h2>민음사 책장</h2>
            </div>
            <div className="book-filters" aria-label="책 분야 필터">
              {(["전체", ...categories.map(({ name }) => name)] as const).map(
                (category) => (
                  <button
                    aria-pressed={selectedCategory === category}
                    className={
                      selectedCategory === category ? "filter-active" : ""
                    }
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    type="button"
                  >
                    {category}
                  </button>
                ),
              )}
            </div>
          </div>

          <div className="books-meta">
            <p>
              마음에 드는 책을 골라보세요 <span>·</span> {visibleBooks.length}권
              <small>표지는 자체 제작 그래픽이며, 책 정보는 민음사로 연결됩니다.</small>
            </p>
            {selectedCategory !== "전체" && (
              <button
                className="reset-filter"
                onClick={() => setSelectedCategory("전체")}
                type="button"
              >
                전체 책 보기
              </button>
            )}
          </div>

          {visibleBooks.length > 0 ? (
            <div className="book-grid">
              {visibleBooks.map((book) => (
                <article className="book-card" key={book.id}>
                  <div className={`book-cover cover-${book.cover}`}>
                    <span className="cover-note">{book.coverNote}</span>
                    <span className="cover-title">{book.title}</span>
                    <span className="cover-author">{book.author}</span>
                    <span className="cover-decoration" aria-hidden="true" />
                    <button
                      aria-label={
                        favorites.includes(book.id)
                          ? `${book.title} 관심 도서 해제`
                          : `${book.title} 관심 도서 추가`
                      }
                      aria-pressed={favorites.includes(book.id)}
                      className={`favorite-button${favorites.includes(book.id) ? " favorite-active" : ""}`}
                      onClick={() => toggleFavorite(book.id)}
                      type="button"
                    >
                      <svg aria-hidden="true" viewBox="0 0 20 20">
                        <path d="M10 17s-6.5-3.8-6.5-8.5A3.5 3.5 0 0 1 10 6.7a3.5 3.5 0 0 1 6.5 1.8C16.5 13.2 10 17 10 17Z" />
                      </svg>
                    </button>
                    {book.badge && (
                      <span className="book-badge">{book.badge}</span>
                    )}
                  </div>
                  <div className="book-info">
                    <div className="book-title-row">
                      <span className="book-category">{book.category}</span>
                      <span className="book-title">{book.title}</span>
                    </div>
                    <p className="book-author">{book.author}</p>
                    <p className="book-description">{book.description}</p>
                    <a
                      className="book-source"
                      href={book.sourceUrl}
                      rel="noreferrer"
                      target="_blank"
                    >
                      민음사 도서 정보 <ArrowIcon />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state" role="status">
              <span aria-hidden="true">⌕</span>
              <strong>아직 이 책장에는 책이 없어요</strong>
              <p>다른 검색어나 분야로 다시 찾아보세요.</p>
              <button
                onClick={() => {
                  setSearch("");
                  setSelectedCategory("전체");
                }}
                type="button"
              >
                책장 전체 보기
              </button>
            </div>
          )}
        </section>

        <section className="quote-banner" id="about">
          <span className="quote-mark" aria-hidden="true">
            “
          </span>
          <div>
            <p>책은 잠시 다른 삶을 살아보는 가장 다정한 방법.</p>
            <span>물결책방에서, 당신의 다음 페이지를 응원합니다.</span>
          </div>
          <a href="#categories" aria-label="책 분야 둘러보기">
            <ArrowIcon />
          </a>
        </section>
      </main>

      <footer className="site-footer">
        <a className="wordmark footer-wordmark" href="#home">
          <span className="wordmark-mark" aria-hidden="true">
            물
          </span>
          <span>
            물결책방
            <small>WAVE BOOKS</small>
          </span>
        </a>
        <p>좋은 문장과 함께, 조금 더 맑은 하루.</p>
        <a className="back-to-top" href="#home">
          맨 위로 ↑
        </a>
      </footer>
    </div>
  );
}

export default App;
