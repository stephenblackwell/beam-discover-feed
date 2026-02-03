import React, { useState, useEffect } from 'react';

// Sample data for the prototype
const sampleTracks = [
  { id: 1, title: "Midnight Drive", artist: "Luna Vale", genre: "Pop", timeAgo: "2h ago", image: "🌙", forFansOf: "Lorde, Billie Eilish", label: "Debut", superfans: 47, isNew: true },
  { id: 2, title: "Electric Hearts", artist: "The Neon Collective", genre: "Rock/Alternative", timeAgo: "5h ago", image: "⚡", forFansOf: "The 1975, COIN", label: "Trending", superfans: 128 },
  { id: 3, title: "Golden Hour", artist: "Sage Morrison", genre: "Country", timeAgo: "1d ago", image: "🌅", forFansOf: "Kacey Musgraves", label: "Climbing", superfans: 89 },
  { id: 4, title: "Concrete Jungle", artist: "Metro Pulse", genre: "Hip-Hop", timeAgo: "3h ago", image: "🏙️", forFansOf: "J. Cole, Earthgang", superfans: 203 },
  { id: 5, title: "Velvet Sky", artist: "Aria Chen", genre: "Electronic", timeAgo: "12h ago", image: "✨", forFansOf: "ODESZA, Bonobo", label: "New this week", superfans: 64 },
  { id: 6, title: "Wildfire", artist: "Desert Rose", genre: "Latin", timeAgo: "6h ago", image: "🔥", forFansOf: "Bad Bunny, Rosalía", superfans: 156 },
  { id: 7, title: "Ocean Eyes", artist: "Coral Bay", genre: "Indie/Alternative", timeAgo: "2d ago", image: "🌊", forFansOf: "Phoebe Bridgers", superfans: 71 },
  { id: 8, title: "Neon Dreams", artist: "Synth Wave", genre: "Electronic", timeAgo: "8h ago", image: "💜", forFansOf: "The Midnight", label: "Debut", superfans: 33, isNew: true },
];

const sampleClubs = [
  { id: 1, name: "Miami HEAT", type: "Brand", members: "20K", initials: "MH", color: "#98002E" },
  { id: 2, name: "Fender Guitars", type: "Musical Equipment", members: "1.5K", initials: "F", color: "#D52B1E" },
  { id: 3, name: "Poppi Soda", type: "Brand", members: "1.3K", initials: "P", color: "#FF6B9D" },
  { id: 4, name: "Sony Music", type: "Label", members: "682", initials: "SM", color: "#000000" },
];

const sampleChallenges = [
  { id: 1, title: "Summer Anthem Challenge", sponsor: "Poppi", deadline: "Feb 28", prize: "$5,000" },
  { id: 2, title: "Dale HEAT Challenge", sponsor: "Miami Heat", deadline: "Mar 15", prize: "$5,000" },
  { id: 3, title: "Remix Challenge", sponsor: "Hyph", deadline: "Mar 1", prize: "$2,500" },
];

const sampleCampuses = [
  { id: 1, name: "UCLA", type: "College/University", initials: "UC" },
  { id: 2, name: "Villanova University", type: "College/University", initials: "VU" },
  { id: 3, name: "NYU", type: "College/University", initials: "NY" },
];

const genres = ["The Beam 50", "Pop", "Rock/Alternative", "Hip-Hop", "Country", "Electronic", "Latin"];

// Utility to shuffle array (for session randomization)
const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

// Label badge component
const LabelBadge = ({ label }) => {
  const colors = {
    Debut: 'bg-green-500',
    Trending: 'bg-orange-500',
    'New this week': 'bg-blue-500',
    Climbing: 'bg-purple-500',
  };

  return (
    <span className={`${colors[label] || 'bg-gray-500'} text-white text-xs px-2 py-0.5 rounded-full`}>
      {label}
    </span>
  );
};

// Track card component (vertical feed item)
const TrackCard = ({ track, expanded = false, onExpand }) => {
  const [isFan, setIsFan] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <div className="bg-zinc-900 rounded-2xl overflow-hidden">
      {/* Album art / video placeholder */}
      <div
        className="aspect-square bg-gradient-to-br from-zinc-800 to-zinc-900 flex items-center justify-center text-6xl cursor-pointer"
        onClick={() => onExpand && onExpand(track.id)}
      >
        {track.image}
      </div>

      {/* Track info */}
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-white font-semibold text-lg">{track.title}</h3>
              {track.label && <LabelBadge label={track.label} />}
            </div>
            <p className="text-zinc-400 text-sm">
              {track.artist} · {track.genre}
            </p>
            {track.forFansOf && <p className="text-zinc-500 text-xs mt-1">For fans of {track.forFansOf}</p>}
          </div>
          <button className="text-zinc-400 p-1">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
            </svg>
          </button>
        </div>

        {/* Social proof */}
        {track.superfans > 0 && <p className="text-zinc-500 text-xs mb-3">{track.superfans} superfans backing this</p>}

        {/* Action buttons */}
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => setIsFan(!isFan)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              isFan ? 'bg-cyan-500 text-white' : 'bg-zinc-800 text-white hover:bg-zinc-700'
            }`}
          >
            FAN
          </button>
          <button className="px-3 py-2 rounded-full text-sm bg-zinc-800 text-white flex items-center gap-1">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M3.293 9.707a1 1 0 010-1.414l6-6a1 1 0 011.414 0l6 6a1 1 0 01-1.414 1.414L11 5.414V17a1 1 0 11-2 0V5.414L4.707 9.707a1 1 0 01-1.414 0z"
                clipRule="evenodd"
              />
            </svg>
            Vote
          </button>
          <button className="px-3 py-2 rounded-full text-sm bg-zinc-800 text-white">Share</button>
          <button
            onClick={() => setSaved(!saved)}
            className={`px-3 py-2 rounded-full text-sm ${saved ? 'bg-cyan-500 text-white' : 'bg-zinc-800 text-white'}`}
          >
            Save
          </button>
        </div>

        {/* Expanded content - Comments section */}
        {expanded && (
          <div className="mt-4 pt-4 border-t border-zinc-800">
            <div className="flex items-center justify-between mb-2">
              <span className="text-zinc-400 text-sm">Comments</span>
              <span className="text-zinc-500 text-xs">459</span>
            </div>
            <div className="bg-zinc-800 rounded-lg p-3">
              <p className="text-zinc-300 text-sm">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et d...</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Horizontal scroll section
const HorizontalSection = ({ title, children }) => (
  <div className="py-4">
    <div className="flex justify-between items-center mb-3 px-4">
      <h2 className="text-white font-semibold text-lg">{title}</h2>
      <button className="text-zinc-400 text-sm flex items-center">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
    <div className="flex gap-3 overflow-x-auto px-4 pb-2" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      {children}
    </div>
  </div>
);

// Club card
const ClubCard = ({ club }) => (
  <div className="w-32 flex-shrink-0 text-center">
    <div
      className="w-20 h-20 mx-auto rounded-full flex items-center justify-center text-white font-bold text-xl mb-2"
      style={{ backgroundColor: club.color || '#333' }}
    >
      {club.initials}
    </div>
    <h4 className="text-white text-sm font-medium truncate">{club.name}</h4>
    <p className="text-zinc-500 text-xs">{club.type}</p>
    <button className="mt-2 px-4 py-1 bg-zinc-800 text-white text-xs rounded-full hover:bg-zinc-700">Join</button>
  </div>
);

// Challenge card
const ChallengeCard = ({ challenge }) => (
  <div className="w-48 flex-shrink-0 bg-zinc-800 rounded-xl p-4">
    <div className="text-green-400 text-xs font-medium mb-1">{challenge.prize}</div>
    <h4 className="text-white text-sm font-medium mb-1">{challenge.title}</h4>
    <p className="text-zinc-500 text-xs mb-3">Deadline: {challenge.deadline}</p>
    <button className="w-full py-2 bg-zinc-700 text-white text-sm rounded-lg hover:bg-zinc-600">View</button>
  </div>
);

// Campus card
const CampusCard = ({ campus }) => (
  <div className="w-32 flex-shrink-0 text-center">
    <div className="w-20 h-20 mx-auto rounded-full bg-zinc-700 flex items-center justify-center text-white font-bold text-xl mb-2">
      {campus.initials}
    </div>
    <h4 className="text-white text-sm font-medium truncate">{campus.name}</h4>
    <p className="text-zinc-500 text-xs">{campus.type}</p>
    <button className="mt-2 px-4 py-1 bg-zinc-800 text-white text-xs rounded-full hover:bg-zinc-700">Join</button>
  </div>
);

// Genre filter tabs
const GenreTabs = ({ genres, activeGenre, onSelect }) => (
  <div className="flex gap-2 overflow-x-auto px-4 py-3" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
    {genres.map((genre) => (
      <button
        key={genre}
        onClick={() => onSelect(genre)}
        className={`px-4 py-2 rounded-full text-sm whitespace-nowrap transition-colors ${
          activeGenre === genre ? 'bg-white text-black font-medium' : 'bg-zinc-800 text-white hover:bg-zinc-700'
        }`}
      >
        {genre}
      </button>
    ))}
  </div>
);

// Status bar component
const StatusBar = () => (
  <div className="flex justify-between items-center px-6 py-2 text-white text-sm">
    <span className="font-medium">9:45</span>
    <div className="flex items-center gap-1">
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
        <path
          fillRule="evenodd"
          d="M17.778 8.222c-4.296-4.296-11.26-4.296-15.556 0A1 1 0 01.808 6.808c5.076-5.077 13.308-5.077 18.384 0a1 1 0 01-1.414 1.414zM14.95 11.05a7 7 0 00-9.9 0 1 1 0 01-1.414-1.414 9 9 0 0112.728 0 1 1 0 01-1.414 1.414zM12.12 13.88a3 3 0 00-4.242 0 1 1 0 01-1.415-1.415 5 5 0 017.072 0 1 1 0 01-1.415 1.415zM9 16a1 1 0 102 0 1 1 0 00-2 0z"
          clipRule="evenodd"
        />
      </svg>
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
        <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
      </svg>
      <div className="w-6 h-3 border border-white rounded-sm relative ml-1">
        <div className="absolute inset-0.5 right-1 bg-white rounded-sm"></div>
      </div>
    </div>
  </div>
);

// Main Discover Feed Component
export default function App() {
  const [activeGenre, setActiveGenre] = useState('The Beam 50');
  const [tracks, setTracks] = useState([]);
  const [expandedTrack, setExpandedTrack] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  // Initialize with shuffled tracks (simulating session randomization)
  useEffect(() => {
    const pinnedTracks = sampleTracks.filter((t) => t.isNew);
    const regularTracks = sampleTracks.filter((t) => !t.isNew);
    const shuffledRegular = shuffleArray(regularTracks);
    setTracks([...pinnedTracks, ...shuffledRegular]);
  }, []);

  // Simulate pull-to-refresh
  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      const pinnedTracks = sampleTracks.filter((t) => t.isNew);
      const regularTracks = sampleTracks.filter((t) => !t.isNew);
      const shuffledRegular = shuffleArray(regularTracks);
      setTracks([...pinnedTracks, ...shuffledRegular]);
      setRefreshing(false);
    }, 800);
  };

  // Filter tracks by genre
  const filteredTracks = activeGenre === 'The Beam 50' ? tracks : tracks.filter((t) => t.genre === activeGenre);

  return (
    <div className="min-h-screen bg-black">
      <div className="max-w-md mx-auto bg-black min-h-screen relative">
        <StatusBar />

        {/* Header */}
        <div className="sticky top-0 bg-black/95 backdrop-blur-sm z-10">
          <div className="flex justify-between items-center px-4 py-3">
            <h1 className="text-white text-2xl font-bold">Discover</h1>
            <div className="flex gap-3">
              <button className="text-white">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
                  />
                </svg>
              </button>
              <button className="text-white">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>
          </div>
          <GenreTabs genres={genres} activeGenre={activeGenre} onSelect={setActiveGenre} />
        </div>

        {refreshing && (
          <div className="flex justify-center py-4">
            <div className="w-6 h-6 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}

        <div className="px-4 py-2">
          <button onClick={handleRefresh} className="text-cyan-500 text-sm flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
            Refresh for new tracks
          </button>
        </div>

        <div className="pb-20">
          {filteredTracks[0] && (
            <div className="px-4 py-2">
              <TrackCard
                track={filteredTracks[0]}
                expanded={expandedTrack === filteredTracks[0].id || filteredTracks[0].isNew}
                onExpand={setExpandedTrack}
              />
            </div>
          )}

          {filteredTracks[1] && (
            <div className="px-4 py-2">
              <TrackCard track={filteredTracks[1]} expanded={expandedTrack === filteredTracks[1].id} onExpand={setExpandedTrack} />
            </div>
          )}

          <div className="px-4 py-3">
            <h2 className="text-white font-semibold">Discover more</h2>
          </div>

          <GenreTabs genres={genres} activeGenre={activeGenre} onSelect={setActiveGenre} />

          {filteredTracks.slice(2, 4).map((track) => (
            <div key={track.id} className="px-4 py-2">
              <TrackCard track={track} expanded={expandedTrack === track.id} onExpand={setExpandedTrack} />
            </div>
          ))}

          <HorizontalSection title="Clubs">
            {sampleClubs.map((club) => (
              <ClubCard key={club.id} club={club} />
            ))}
          </HorizontalSection>

          {filteredTracks.slice(4, 6).map((track) => (
            <div key={track.id} className="px-4 py-2">
              <TrackCard track={track} expanded={expandedTrack === track.id} onExpand={setExpandedTrack} />
            </div>
          ))}

          <HorizontalSection title="Challenges">
            {sampleChallenges.map((challenge) => (
              <ChallengeCard key={challenge.id} challenge={challenge} />
            ))}
          </HorizontalSection>

          {filteredTracks.slice(6).map((track) => (
            <div key={track.id} className="px-4 py-2">
              <TrackCard track={track} expanded={expandedTrack === track.id} onExpand={setExpandedTrack} />
            </div>
          ))}

          <HorizontalSection title="Campus">
            {sampleCampuses.map((campus) => (
              <CampusCard key={campus.id} campus={campus} />
            ))}
          </HorizontalSection>
        </div>

        {/* Bottom navigation */}
        <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-black/95 backdrop-blur-sm border-t border-zinc-800">
          <div className="flex justify-around py-3">
            <button className="flex flex-col items-center text-cyan-500">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
              </svg>
              <span className="text-xs mt-1">Discover</span>
            </button>
            <button className="flex flex-col items-center text-zinc-500">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11.707 4.707a1 1 0 00-1.414-1.414L10 9.586 8.707 8.293a1 1 0 00-1.414 0l-2 2a1 1 0 101.414 1.414L8 10.414l1.293 1.293a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="text-xs mt-1">Charts</span>
            </button>
            <button className="flex flex-col items-center text-zinc-500">
              <div className="w-10 h-10 rounded-full bg-cyan-500 flex items-center justify-center -mt-4">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <span className="text-xs mt-1">Post</span>
            </button>
            <button className="flex flex-col items-center text-zinc-500">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
              </svg>
              <span className="text-xs mt-1">Groups</span>
            </button>
            <button className="flex flex-col items-center text-zinc-500">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
              <span className="text-xs mt-1">Profile</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

