import { defineStore } from 'pinia'
import type { Song } from '../types/song'

interface PlaylistState {
  playlist: Song[]
  searchTerms: string
  selectedCategory: string
  showFavoriteOnly: boolean
  currentSong: Song | null
  showYoutubeModal: boolean
  newSongTitle: string
  newSongArtist: string
}

export const usePlaylistStore = defineStore('playlist', {
  state: (): PlaylistState => ({
    playlist: [
      {
        id: 1,
        title: 'what about now',
        artist: 'Daughtry',
        category: '英文歌',
        cover: '/images/song1.jpeg',
        youtubeId: 'roDXSHSEuoo',
        favorite: false,
      },
      {
        id: 2,
        title: '一百萬個可能',
        artist: 'Christine Welch',
        category: '中文歌',
        cover: '/images/song2.jpeg',
        youtubeId: 'hzypdAfwN24',
        favorite: false,
      },
      {
        id: 3,
        title: 'Me llamas',
        artist: 'Piso 21',
        category: '西文歌',
        cover: '/images/song3.jpeg',
        youtubeId: 'F3uzNaw-uhE',
        favorite: false,
      },
      {
        id: 4,
        title: '我愛中華電信',
        artist: '求職特別版',
        category: '應徵歌單',
        cover: '/images/song4.png',
        youtubeId: '1CFQ1t5WqeY',
        favorite: false,
      },
      {
        id: 5,
        title: '請錄取我',
        artist: '面試特別版',
        category: '應徵歌單',
        cover: '/images/song5.jpeg',
        youtubeId: '8pifUrKaQQI',
        favorite: false,
      },
    ],
    searchTerms: '',
    selectedCategory: '全部',
    showFavoriteOnly: false,
    currentSong: null,
    showYoutubeModal: false,
    newSongTitle: '',
    newSongArtist: '',
  }),

  getters: {
    categories: (state): string[] => {
      const categoryList = state.playlist.map((song) => song.category)
      return [...new Set(categoryList)]
    },

    filteredPlaylist: (state): Song[] => {
      let result = state.playlist

      if (state.searchTerms.trim()) {
        const keyword = state.searchTerms.toLowerCase()
        result = result.filter((song) => {
          return (
            song.title.toLowerCase().includes(keyword) ||
            song.artist.toLowerCase().includes(keyword)
          )
        })
      }

      if (state.selectedCategory !== '全部') {
        result = result.filter((song) => song.category === state.selectedCategory)
      }

      if (state.showFavoriteOnly) {
        result = result.filter((song) => song.favorite)
      }

      return result
    },

    favoriteCount: (state): number => {
      return state.playlist.filter((song) => song.favorite).length
    },

    youtubeWatchUrl: (state): string => {
      if (!state.currentSong?.youtubeId) return ''
      return `https://www.youtube.com/watch?v=${state.currentSong.youtubeId}`
    },

    youtubeEmbedUrl: (state): string => {
      if (!state.currentSong?.youtubeId) return ''
      return `https://www.youtube.com/embed/${state.currentSong.youtubeId}?autoplay=1`
    },
  },

  actions: {
    playSong(song: Song) {
      this.currentSong = song
      this.showYoutubeModal = true
    },

    closeYoutube() {
      this.showYoutubeModal = false
    },

    toggleFavorite(song: Song) {
      song.favorite = !song.favorite
    },

    addSong() {
      const title = this.newSongTitle.trim()
      const artist = this.newSongArtist.trim()

      if (!title) {
        alert('請輸入歌曲名稱')
        return
      }

      const isDuplicate = this.playlist.some(
        (song) => song.title.toLowerCase() === title.toLowerCase()
      )

      if (isDuplicate) {
        alert('這首歌已經在播放列表中了')
        return
      }

      const newSong: Song = {
        id: Date.now(),
        title,
        artist: artist || '未知歌手',
        category: '自訂歌曲',
        cover: '/images/song5.jpeg',
        favorite: false,
      }

      this.playlist.push(newSong)
      this.newSongTitle = ''
      this.newSongArtist = ''
    },

    deleteSong(songId: number) {
      this.playlist = this.playlist.filter((song) => song.id !== songId)

      if (this.currentSong && this.currentSong.id === songId) {
        this.currentSong = null
      }
    },

    loadFromStorage() {
      const savedPlaylist = localStorage.getItem('vue-playlist')
      if (savedPlaylist) {
        this.playlist = JSON.parse(savedPlaylist) as Song[]
      }
    },
  },
})