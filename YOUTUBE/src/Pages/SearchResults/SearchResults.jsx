import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Sidebar from '../../Component/Sidebar/Sidebar.jsx';
import { value_converter } from '../../Component/utils';
import moment from 'moment';

// ✅ Correct way to use API key
const API_KEY = import.meta.env.VITE_API_KEY;

const SearchResults = () => {
  const { query } = useParams();
  const [results, setResults] = useState([]);

  const fetchResults = async () => {
    try {
      // 1. Search videos/channels/playlists
      const searchUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${encodeURIComponent(
        query
      )}&maxResults=15&type=video,channel,playlist&key=${API_KEY}`;

      const res = await fetch(searchUrl);
      const data = await res.json();

      // Collect all videoIds
      const videoIds = data.items
        .filter((item) => item.id.kind === 'youtube#video')
        .map((item) => item.id.videoId)
        .join(',');

      let statsMap = {};
      if (videoIds) {
        // 2. Fetch video statistics for those videoIds
        const statsRes = await fetch(
          `https://www.googleapis.com/youtube/v3/videos?part=statistics&id=${videoIds}&key=${API_KEY}`
        );
        const statsData = await statsRes.json();
        statsMap = statsData.items.reduce((acc, video) => {
          acc[video.id] = video.statistics;
          return acc;
        }, {});
      }

      // 3. Attach statistics + channel thumbnail to items
      const itemsWithExtras = await Promise.all(
        data.items.map(async (item) => {
          if (item.id.kind === 'youtube#video') {
            item.statistics = statsMap[item.id.videoId];
          }
          // Fetch channel icon
          if (item.snippet.channelId) {
            const channelRes = await fetch(
              `https://www.googleapis.com/youtube/v3/channels?part=snippet&id=${item.snippet.channelId}&key=${API_KEY}`
            );
            const channelData = await channelRes.json();
            item.channelThumb =
              channelData.items[0]?.snippet?.thumbnails?.default?.url;
          }
          return item;
        })
      );

      setResults(itemsWithExtras || []);
    } catch (error) {
      console.error('Error fetching search results:', error);
    }
  };

  useEffect(() => {
    fetchResults();
  }, [query]);

  return (
    <div className="p-4 ml-70">
      <Sidebar />
      <h2 className="text-xl font-semibold mb-4">
        Search Results for "{query}"
      </h2>
      <div className="grid gap-6">
        {results.map((item, index) => {
          const { id, snippet, statistics } = item;
          const type = id.kind.split('#')[1];
          let linkTo = '#';

          if (type === 'video')
            linkTo = `/video/${snippet.categoryId || '0'}/${id.videoId}`;
          if (type === 'channel')
            linkTo = `https://www.youtube.com/channel/${id.channelId}`;
          if (type === 'playlist')
            linkTo = `https://www.youtube.com/playlist?list=${id.playlistId}`;

          return (
            <Link
              to={linkTo}
              key={index}
              target={type !== 'video' ? '_blank' : '_self'}
              className="block hover:bg-gray-100 p-4 rounded-lg"
            >
              <div className="flex items-start gap-4">
                <img
                  src={snippet.thumbnails.medium.url}
                  alt="thumb"
                  className="w-150 rounded-lg"
                />
                <div>
                  <h3 className="text-lg cursor-pointer mb-1">
                    {snippet.title}
                  </h3>
                  <p className="cursor-pointer text-gray-500 text-xs font-semibold mb-2">
                    {statistics?.viewCount && (
                      <>
                        {value_converter(statistics.viewCount)} views •{' '}
                      </>
                    )}
                    {moment(snippet.publishedAt).fromNow()}
                  </p>
                  <p className="text-xs text-gray-600 mb-2 flex items-center gap-2">
                    {item.channelThumb && (
                      <img
                        src={item.channelThumb}
                        alt={snippet.channelTitle}
                        className="w-6 h-6 rounded-full"
                      />
                    )}
                    {snippet.channelTitle}
                  </p>
                  <p className="text-sm text-gray-500 mb-2">
                    {snippet.description.slice(0, 100)}...
                  </p>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default SearchResults;
