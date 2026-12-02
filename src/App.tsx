import { useRef, useState } from 'react';
import {
  Home, Film, Video, PlusCircle, User,
  Search, Heart, MessageCircle, Share2,
  Play, Upload, ArrowLeft
} from 'lucide-react';

type Tab = 'Home' | 'Reels' | 'Videos' | 'Upload' | 'Profile';

function App() {
  const [tab, setTab] = useState<Tab>('Home');
  const [category, setCategory] = useState('All');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState('');
  const [liked, setLiked] = useState<number[]>([]);
  const [search, setSearch] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  const videos = [
    {
      id: 1,
      title: 'Funny Comedy Video 😂',
      creator: 'Funny Creator',
      category: 'Comedy',
      duration: 'Short'
    },
    {
      id: 2,
      title: 'Amazing Animal Moments 🐶',
      creator: 'Animal World',
      category: 'Animals',
      duration: 'Short'
    },
    {
      id: 3,
      title: 'Desi Funny Moments 🤣',
      creator: 'Desi Comedy',
      category: 'Comedy',
      duration: 'Long'
    },
    {
      id: 4,
      title: 'Crazy Entertainment',
      creator: 'Fun Studio',
      category: 'Entertainment',
      duration: 'Long'
    }
  ];

  const filtered = videos.filter(v =>
    (category === 'All' || v.category === category) &&
    v.title.toLowerCase().includes(search.toLowerCase())
  );

  function chooseFile(file?: File) {
    if (!file) return;

    if (!file.type.startsWith('video/')) {
      alert('कृपया वीडियो फाइल चुनें।');
      return;
    }

    if (file.size > 100 * 1024 * 1024) {
      alert('शुरुआती डेमो में 100 MB तक की वीडियो चुनें।');
      return;
    }

    if (preview) URL.revokeObjectURL(preview);

    setSelectedFile(file);
    setPreview(URL.createObjectURL(file));
  }

  function toggleLike(id: number) {
    setLiked(old =>
      old.includes(id)
        ? old.filter(item => item !== id)
        : [...old, id]
    );
  }

  return (
    <div className="app">
      <header className="header">
        <div className="brand">
          <span className="brand-icon">😂</span>
          <span>FUNNY <b>WORLD</b></span>
        </div>
        <button className="icon-button" onClick={() => setTab('Home')}>
          <Search />
        </button>
      </header>

      <main className="main">
        {tab === 'Upload' ? (
          <section className="upload-page">
            <h1>Upload Video</h1>
            <p>अपनी मजेदार वीडियो चुनें और शेयर करने की तैयारी करें।</p>

            <div
              className="upload-box"
              onClick={() => fileRef.current?.click()}
            >
              <Upload size={45} />
              <h3>Choose Video</h3>
              <p>MP4, MOV और अन्य वीडियो फाइल</p>
              <button className="primary">Select Video</button>
            </div>

            <input
              ref={fileRef}
              type="file"
              accept="video/*"
              hidden
              onChange={e => chooseFile(e.target.files?.[0])}
            />

            {preview && (
              <div className="preview-box">
                <video src={preview} controls />
                <p>{selectedFile?.name}</p>
                <button
                  className="primary"
                  onClick={() => alert(
                    'यह अभी लोकल प्रीव्यू है। असली अपलोड सुविधा अगले चरण में जुड़ेगी।'
                  )}
                >
                  Continue
                </button>
              </div>
            )}
          </section>
        ) : tab === 'Profile' ? (
          <section className="profile">
            <div className="avatar">👤</div>
            <h2>My Profile</h2>
            <p>FUNNY WORLD Member</p>
            <div className="stats">
              <div><b>0</b><span>Videos</span></div>
              <div><b>{liked.length}</b><span>Likes</span></div>
              <div><b>0</b><span>Followers</span></div>
            </div>
            <p className="muted">आपकी प्रोफाइल और वीडियो यहाँ दिखाई देंगे।</p>
          </section>
        ) : (
          <>
            <section className="welcome">
              <div>
                <p>WELCOME TO</p>
                <h1>FUNNY WORLD 😂</h1>
                <span>देखो, हँसो और शेयर करो!</span>
              </div>
              <div className="welcome-emoji">🤣</div>
            </section>

            <div className="search-box">
              <Search size={19} />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search funny videos..."
              />
            </div>

            <div className="categories">
              {['All', 'Comedy', 'Animals', 'Entertainment'].map(c => (
                <button
                  key={c}
                  className={category === c ? 'chip active' : 'chip'}
                  onClick={() => setCategory(c)}
                >
                  {c}
                </button>
              ))}
            </div>

            <div className="section-heading">
              <h2>{tab === 'Reels' ? 'Funny Reels' :
                tab === 'Videos' ? 'All Videos' : 'Trending Videos'}</h2>
              <span>{filtered.length} videos</span>
            </div>

            <div className={tab === 'Reels' ? 'video-grid reels' : 'video-grid'}>
              {filtered
                .filter(v => tab !== 'Reels' || v.duration === 'Short')
                .filter(v => tab !== 'Videos' || v.duration === 'Long')
                .map(v => (
                  <article className="video-card" key={v.id}>
                    <div className="video-placeholder">
                      <Play size={40} fill="white" />
                      <span className="video-tag">{v.duration}</span>
                      <span className="coming">VIDEO COMING SOON</span>
                    </div>
                    <div className="video-info">
                      <h3>{v.title}</h3>
                      <p>{v.creator}</p>
                      <div className="actions">
                        <button onClick={() => toggleLike(v.id)}>
                          <Heart
                            size={19}
                            fill={liked.includes(v.id) ? '#ff375f' : 'none'}
                            color={liked.includes(v.id) ? '#ff375f' : 'currentColor'}
                          />
                          {liked.includes(v.id) ? 'Liked' : 'Like'}
                        </button>
                        <button onClick={() => alert('Comments अगले अपडेट में आएँगे।')}>
                          <MessageCircle size={19} /> Comment
                        </button>
                        <button onClick={() => {
                          if (navigator.share) {
                            navigator.share({ title: v.title });
                          } else {
                            alert('Share अगले अपडेट में आएगा।');
                          }
                        }}>
                          <Share2 size={19} /> Share
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
            </div>
          </>
        )}
      </main>

      <nav className="bottom-nav">
        {([
          ['Home', Home],
          ['Reels', Film],
          ['Videos', Video],
          ['Upload', PlusCircle],
          ['Profile', User]
        ] as const).map(([name, Icon]) => (
          <button
            key={name}
            className={tab === name ? 'nav-item selected' : 'nav-item'}
            onClick={() => setTab(name)}
          >
            <Icon size={22} />
            <span>{name}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}

export default App;
