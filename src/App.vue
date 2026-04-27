<script setup lang="ts">
import { onMounted, watch } from 'vue'
import { usePlaylistStore } from './stores/playlist'

const store = usePlaylistStore()

onMounted(() => {
  store.loadFromStorage()
})

watch(
  () => store.playlist,
  (newPlaylist) => {
    localStorage.setItem('vue-playlist', JSON.stringify(newPlaylist))
  },
  { deep: true }
)
</script>

<template>
  <div class="container">
    <section class="hero">
      <div class="hero-badge">Enterprise Playlist Dashboard</div>
      <h1>中華電信歌單管理系統</h1>
      <p class="hero-text">使用 Vue 3、TypeScript 與 Pinia 製作的歌單查詢、收藏與播放介面</p>

      <div class="stats">
        <div class="stat-card">
          <span class="stat-label">收藏歌曲數</span>
          <strong>{{ store.favoriteCount }}</strong>
        </div>
        <div class="stat-card">
          <span class="stat-label">歌單總數</span>
          <strong>{{ store.playlist.length }}</strong>
        </div>
        <div class="stat-card">
          <span class="stat-label">搜尋結果</span>
          <strong>{{ store.filteredPlaylist.length }}</strong>
        </div>
      </div>
    </section>

    <section class="panel">
      <div class="toolbar">
        <input v-model="store.searchTerms" placeholder="搜尋歌名或歌手" />

        <select v-model="store.selectedCategory">
          <option value="全部">全部</option>
          <option v-for="category in store.categories" :key="category" :value="category">
            {{ category }}
          </option>
        </select>

        <label class="check-label">
          <input v-model="store.showFavoriteOnly" type="checkbox" />
          只看收藏
        </label>
      </div>

      <div class="add-form">
        <input v-model="store.newSongTitle" placeholder="新增歌曲名稱" />
        <input v-model="store.newSongArtist" placeholder="新增歌手名稱" />
        <button class="primary-btn" @click="store.addSong">新增歌曲</button>
      </div>
    </section>

    <div class="song-list">
      <div
        v-for="song in store.filteredPlaylist"
        :key="song.id"
        class="song-item"
        :class="{ playing: store.currentSong?.id === song.id }"
      >
        <img :src="song.cover" :alt="song.title" class="cover" />

        <div class="song-info">
          <h3>{{ song.title }}</h3>
          <p class="song-meta">{{ song.artist }}・{{ song.category }}</p>
        </div>

        <div class="actions">
          <button class="primary-btn" @click="store.playSong(song)">
            {{ store.currentSong?.id === song.id ? '播放中' : '播放' }}
          </button>

          <button class="favorite-btn" @click="store.toggleFavorite(song)">
            {{ song.favorite ? '♥' : '♡' }}
          </button>

          <button class="delete-btn" @click="store.deleteSong(song.id)">
            刪除
          </button>
        </div>
      </div>
    </div>

    <div
      v-if="store.showYoutubeModal && store.currentSong"
      class="modal-overlay"
      @click="store.closeYoutube"
    >
      <div class="modal-content" @click.stop>
        <div class="modal-header">
          <div>
            <p class="modal-label">Now Playing</p>
            <h2>{{ store.currentSong.title }}</h2>
          </div>
          <button class="delete-btn" @click="store.closeYoutube">關閉</button>
        </div>

        <iframe
          width="560"
          height="315"
          :src="store.youtubeEmbedUrl"
          title="YouTube player"
          frameborder="0"
          allow="autoplay; encrypted-media"
          allowfullscreen
        ></iframe>

        <p class="modal-link-wrap">
          <a class="watch-link" :href="store.youtubeWatchUrl" target="_blank">到 YouTube 觀看</a>
        </p>
      </div>
    </div>
  </div>
</template>