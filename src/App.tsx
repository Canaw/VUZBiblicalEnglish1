import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, BookOpen, Clock, User, Download } from 'lucide-react';

interface Chapter {
  id: number;
  title: string;
  duration: string;
  audioFile: string;
}

// Dados dos capítulos (você pode ajustar conforme seus arquivos de áudio)
const chapters: Chapter[] = [
  { id: 1, title: "Introduction to VUZ Method", duration: "15:30", audioFile: "/audio/chapter-01.mp3" },
  { id: 2, title: "Biblical Foundations", duration: "22:45", audioFile: "/audio/chapter-02.mp3" },
  { id: 3, title: "Essential Vocabulary", duration: "18:20", audioFile: "/audio/chapter-03.mp3" },
  { id: 4, title: "Applied Grammar", duration: "25:10", audioFile: "/audio/chapter-04.mp3" },
  { id: 5, title: "Missionary Conversation", duration: "20:35", audioFile: "/audio/chapter-05.mp3" },
  { id: 6, title: "Biblical Texts in English", duration: "28:15", audioFile: "/audio/chapter-06.mp3" },
  { id: 7, title: "Pronunciation and Phonetics", duration: "16:40", audioFile: "/audio/chapter-07.mp3" },
  { id: 8, title: "Practical Exercises", duration: "19:25", audioFile: "/audio/chapter-08.mp3" },
  { id: 9, title: "Missionary Context", duration: "23:50", audioFile: "/audio/chapter-09.mp3" },
  { id: 10, title: "Conclusion and Next Steps", duration: "14:20", audioFile: "/audio/chapter-10.mp3" },
];

function App() {
  const [currentChapter, setCurrentChapter] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration);
    const handleEnded = () => {
      setIsPlaying(false);
      if (currentChapter < chapters.length - 1) {
        setCurrentChapter(currentChapter + 1);
      }
    };

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', updateDuration);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', updateDuration);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [currentChapter]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    setIsPlaying(!isPlaying);
  };

  const skipToChapter = (chapterIndex: number) => {
    setCurrentChapter(chapterIndex);
    setIsPlaying(false);
    setCurrentTime(0);
  };

  const skipForward = () => {
    if (currentChapter < chapters.length - 1) {
      skipToChapter(currentChapter + 1);
    }
  };

  const skipBackward = () => {
    if (currentChapter > 0) {
      skipToChapter(currentChapter - 1);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    if (!audio) return;

    const newTime = (parseFloat(e.target.value) / 100) * duration;
    audio.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value) / 100;
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const progressPercentage = duration ? (currentTime / duration) * 100 : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800">
      {/* Header */}
      <header className="bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <BookOpen className="w-8 h-8 text-blue-400" />
              <div>
                <h1 className="text-2xl font-bold text-white">VUZ Audiolivro</h1>
                <p className="text-blue-200 text-sm">Biblical and Missionary English</p>
              </div>
            </div>
            <button className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors">
              <Download className="w-4 h-4" />
              <span>Download PDF</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Player Principal */}
          <div className="lg:col-span-2">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
              {/* Informações do Capítulo Atual */}
              <div className="text-center mb-8">
                <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center">
                  <BookOpen className="w-16 h-16 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">
                  {chapters[currentChapter].title}
                </h2>
                <p className="text-blue-200">
                  Chapter {currentChapter + 1} of {chapters.length}
                </p>
              </div>

              {/* Controles de Áudio */}
              <div className="space-y-6">
                {/* Barra de Progresso */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm text-blue-200">
                    <span>{formatTime(currentTime)}</span>
                    <span>{formatTime(duration)}</span>
                  </div>
                  <div className="relative">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={progressPercentage}
                      onChange={handleSeek}
                      className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer slider"
                    />
                    <div 
                      className="absolute top-0 left-0 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg pointer-events-none"
                      style={{ width: `${progressPercentage}%` }}
                    />
                  </div>
                </div>

                {/* Controles de Reprodução */}
                <div className="flex items-center justify-center space-x-6">
                  <button
                    onClick={skipBackward}
                    disabled={currentChapter === 0}
                    className="p-3 rounded-full bg-white/20 hover:bg-white/30 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <SkipBack className="w-6 h-6 text-white" />
                  </button>
                  
                  <button
                    onClick={togglePlay}
                    className="p-4 rounded-full bg-blue-600 hover:bg-blue-700 transition-colors"
                  >
                    {isPlaying ? (
                      <Pause className="w-8 h-8 text-white" />
                    ) : (
                      <Play className="w-8 h-8 text-white ml-1" />
                    )}
                  </button>
                  
                  <button
                    onClick={skipForward}
                    disabled={currentChapter === chapters.length - 1}
                    className="p-3 rounded-full bg-white/20 hover:bg-white/30 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <SkipForward className="w-6 h-6 text-white" />
                  </button>
                </div>

                {/* Controle de Volume */}
                <div className="flex items-center space-x-3">
                  <Volume2 className="w-5 h-5 text-blue-200" />
                  <div className="flex-1 relative">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={volume * 100}
                      onChange={handleVolumeChange}
                      className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer slider"
                    />
                    <div 
                      className="absolute top-0 left-0 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg pointer-events-none"
                      style={{ width: `${volume * 100}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Elemento de Áudio */}
              <audio
                ref={audioRef}
                src={chapters[currentChapter].audioFile}
                preload="metadata"
              />
            </div>

            {/* Informações do Livro */}
            <div className="mt-8 bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
              <h3 className="text-xl font-bold text-white mb-4">About the Audiobook</h3>
              <div className="grid md:grid-cols-3 gap-4 text-center">
                <div className="space-y-2">
                  <User className="w-8 h-8 text-blue-400 mx-auto" />
                  <p className="text-blue-200 text-sm">Author</p>
                  <p className="text-white font-semibold">VUZ Method</p>
                </div>
                <div className="space-y-2">
                  <Clock className="w-8 h-8 text-blue-400 mx-auto" />
                  <p className="text-blue-200 text-sm">Total Duration</p>
                  <p className="text-white font-semibold">3h 24min</p>
                </div>
                <div className="space-y-2">
                  <BookOpen className="w-8 h-8 text-blue-400 mx-auto" />
                  <p className="text-blue-200 text-sm">Chapters</p>
                  <p className="text-white font-semibold">{chapters.length}</p>
                </div>
              </div>
              <p className="text-blue-100 mt-4 leading-relaxed">
                An innovative method to learn English through biblical and missionary contexts. 
                Specially developed for Christians who want to expand their ministry and 
                communication in English.
              </p>
            </div>
          </div>

          {/* Lista de Capítulos */}
          <div className="lg:col-span-1">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 sticky top-8">
              <h3 className="text-xl font-bold text-white mb-6">Chapters</h3>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {chapters.map((chapter, index) => (
                  <button
                    key={chapter.id}
                    onClick={() => skipToChapter(index)}
                    className={`w-full text-left p-3 rounded-lg transition-colors ${
                      index === currentChapter
                        ? 'bg-blue-600 text-white'
                        : 'bg-white/5 hover:bg-white/10 text-blue-100'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">
                          {chapter.id}. {chapter.title}
                        </p>
                        <p className={`text-sm ${
                          index === currentChapter ? 'text-blue-200' : 'text-blue-300'
                        }`}>
                          {chapter.duration}
                        </p>
                      </div>
                      {index === currentChapter && isPlaying && (
                        <div className="flex space-x-1 ml-2">
                          <div className="w-1 h-4 bg-white rounded animate-pulse"></div>
                          <div className="w-1 h-4 bg-white rounded animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                          <div className="w-1 h-4 bg-white rounded animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                        </div>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: #3b82f6;
          cursor: pointer;
          border: 2px solid white;
          box-shadow: 0 2px 4px rgba(0,0,0,0.2);
        }
        
        .slider::-moz-range-thumb {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: #3b82f6;
          cursor: pointer;
          border: 2px solid white;
          box-shadow: 0 2px 4px rgba(0,0,0,0.2);
        }
      `}</style>
    </div>
  );
}

export default App;