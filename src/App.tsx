import React, { useEffect, useMemo, useState } from 'react';
import { useHistory } from 'react-router-dom';
import styled from '@emotion/styled';
import { ArrowBack, PlayArrow, Star, StarBorder } from '@mui/icons-material';
import {
  IconButton,
  Theme,
  Typography,
  TextField,
  Chip,
  Stack,
} from '@mui/material';
import { i18n } from 'i18next';
import { IPhoneSettings } from '@npwd/types';
import fetchNui from './utils/fetchNui';
import { LostUbeVideo, ServerPromiseResp } from './types/common';

const Container = styled.div<{ isDarkMode: boolean }>`
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  max-height: 100%;
  background: ${({ isDarkMode }) => (isDarkMode ? '#121212' : '#fafafa')};
  color: ${({ isDarkMode }) => (isDarkMode ? '#f5f5f5' : '#111')};
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.75rem 0.85rem 0.35rem;
`;

const Body = styled.div`
  flex: 1;
  overflow: auto;
  padding: 0.5rem 0.85rem 1rem;
`;

const Card = styled.button<{ isDarkMode: boolean }>`
  width: 100%;
  border: 0;
  text-align: left;
  border-radius: 12px;
  padding: 0.7rem;
  margin-bottom: 0.65rem;
  cursor: pointer;
  display: grid;
  grid-template-columns: 72px 1fr auto;
  gap: 0.65rem;
  align-items: center;
  background: ${({ isDarkMode }) => (isDarkMode ? '#1e1e1e' : '#fff')};
  color: inherit;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.12);
`;

const Thumb = styled.div`
  width: 72px;
  height: 48px;
  border-radius: 8px;
  background: linear-gradient(135deg, #c62828, #7f0000);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const PlayerWrap = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  height: 100%;
`;

const VideoEl = styled.video`
  width: 100%;
  max-height: 42vh;
  background: #000;
  border-radius: 10px;
`;

interface AppProps {
  theme: Theme;
  i18n: i18n;
  settings: IPhoneSettings;
}

const FAV_KEY = 'npwd_lostube_favorites';

const mockVideos: LostUbeVideo[] = [
  {
    id: 'bigbuck',
    title: 'Big Buck Bunny',
    author: 'Blender Foundation',
    description: 'A funny short film about a big bunny.',
    duration: '10:34',
    tags: ['fun', 'animated'],
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    thumbnail: null,
  },
];

const App = (props: AppProps) => {
  const history = useHistory();
  const isDarkMode = props.theme.palette.mode === 'dark';
  const [videos, setVideos] = useState<LostUbeVideo[]>([]);
  const [query, setQuery] = useState('');
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [selected, setSelected] = useState<LostUbeVideo | null>(null);
  const [favorites, setFavorites] = useState<Set<string>>(() => {
    try {
      return new Set(JSON.parse(localStorage.getItem(FAV_KEY) || '[]'));
    } catch {
      return new Set();
    }
  });

  useEffect(() => {
    fetchNui<ServerPromiseResp<LostUbeVideo[]>>(
      'npwd:lostube:getVideos',
      {},
      { status: 'ok', data: mockVideos }
    ).then((resp) => {
      if (resp?.status === 'ok' && resp.data) {
        setVideos(resp.data);
      }
    });
  }, []);

  const tags = useMemo(() => {
    const set = new Set<string>();
    videos.forEach((v) => (v.tags || []).forEach((t) => set.add(t)));
    return Array.from(set).sort();
  }, [videos]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return videos.filter((v) => {
      if (activeTag && !(v.tags || []).includes(activeTag)) return false;
      if (!q) return true;
      return (
        v.title.toLowerCase().includes(q) ||
        v.description.toLowerCase().includes(q) ||
        v.author.toLowerCase().includes(q) ||
        (v.tags || []).some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [videos, query, activeTag]);

  const toggleFavorite = (id: string, event: React.MouseEvent) => {
    event.stopPropagation();
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      localStorage.setItem(FAV_KEY, JSON.stringify(Array.from(next)));
      return next;
    });
  };

  if (selected) {
    return (
      <Container isDarkMode={isDarkMode}>
        <Header>
          <IconButton onClick={() => setSelected(null)} color="inherit">
            <ArrowBack />
          </IconButton>
          <Typography variant="h6" noWrap>
            {selected.title}
          </Typography>
        </Header>
        <Body>
          <PlayerWrap>
            <VideoEl controls autoPlay src={selected.url} />
            <Typography variant="body2" color="textSecondary">
              {selected.author} · {selected.duration}
            </Typography>
            <Typography variant="body1">{selected.description}</Typography>
          </PlayerWrap>
        </Body>
      </Container>
    );
  }

  return (
    <Container isDarkMode={isDarkMode}>
      <Header>
        <IconButton onClick={() => history.goBack()} color="inherit">
          <ArrowBack />
        </IconButton>
        <Typography variant="h6">LostUbe</Typography>
      </Header>
      <Body>
        <TextField
          size="small"
          fullWidth
          placeholder="Search videos"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          sx={{ mb: 1 }}
        />
        <Stack direction="row" spacing={0.5} sx={{ mb: 1, flexWrap: 'wrap', gap: 0.5 }}>
          <Chip
            size="small"
            label="All"
            color={!activeTag ? 'error' : 'default'}
            onClick={() => setActiveTag(null)}
          />
          {tags.map((tag) => (
            <Chip
              key={tag}
              size="small"
              label={tag}
              color={activeTag === tag ? 'error' : 'default'}
              onClick={() => setActiveTag(tag === activeTag ? null : tag)}
            />
          ))}
        </Stack>

        {filtered.length === 0 && (
          <Typography variant="body2">No videos found. Add files under videos/files.</Typography>
        )}

        {filtered.map((video) => (
          <Card
            key={video.id}
            isDarkMode={isDarkMode}
            onClick={() => setSelected(video)}
            type="button"
          >
            <Thumb>
              {video.thumbnail ? <img src={video.thumbnail} alt="" /> : <PlayArrow htmlColor="#fff" />}
            </Thumb>
            <div>
              <Typography variant="subtitle2">{video.title}</Typography>
              <Typography variant="caption" display="block">
                {video.author} · {video.duration}
              </Typography>
            </div>
            <IconButton size="small" onClick={(e) => toggleFavorite(video.id, e)} color="inherit">
              {favorites.has(video.id) ? <Star htmlColor="#ffc107" /> : <StarBorder />}
            </IconButton>
          </Card>
        ))}
      </Body>
    </Container>
  );
};

export default App;
