<script setup>
/**
 * Section Actualités / Journal de bord (`#news`).
 * Trie les articles par date décroissante, adapte titres/dates/catégories selon la locale
 * et ouvre chaque article dans une modale accessible (`BaseModal`).
 */
import { ref, computed } from 'vue'
import BaseModal from './BaseModal.vue'
import { useI18n } from '@/composables/useI18n.js'
import { newsItems } from '@/data/news.js'

const { locale, t } = useI18n()

const newsList = ref(newsItems)

const sortedNews = computed(() => {
  return [...newsList.value].sort((a, b) => new Date(b.date) - new Date(a.date))
})

const getArticleTitle = (article) => {
  if (locale.value === 'en' && article.titleEn) return article.titleEn
  return article.title
}

const getArticleSummary = (article) => {
  if (locale.value === 'en' && article.summaryEn) return article.summaryEn
  return article.summary
}

const getArticleContent = (article) => {
  if (locale.value === 'en' && article.contentEn) return article.contentEn
  return article.content
}

const getArticleDate = (article) => {
  if (locale.value === 'en' && article.dateEn) return article.dateEn
  return article.date
}

const getArticleCategory = (article) => {
  if (locale.value === 'en' && article.categoryEn) return article.categoryEn
  return article.category
}

const activeArticle = ref(null)

const openArticleModal = (article) => {
  activeArticle.value = article
}

const closeArticleModal = () => {
  activeArticle.value = null
}
</script>

<template>
  <section id="news" class="news-section">
    <h2 v-reveal>{{ t('news.title') }}</h2>

    <div class="news-grid">
      <article
        v-for="item in sortedNews"
        :key="item.title"
        v-reveal="{ delay: 100 }"
        class="news-card"
        @click="openArticleModal(item)"
      >
        <div class="news-header-meta">
          <span class="news-category">{{ getArticleCategory(item) }}</span>
          <span class="news-date">{{ getArticleDate(item) }}</span>
        </div>

        <h3>{{ getArticleTitle(item) }}</h3>
        <p>{{ getArticleSummary(item) }}</p>

        <div class="news-read-more">
          <button
            type="button"
            class="news-read-more-btn"
            aria-haspopup="dialog"
            :aria-label="`${t('news.readFullLog')} — ${getArticleTitle(item)}`"
            @click.stop="openArticleModal(item)"
          >
            {{ t('news.readFullLog') }}
          </button>
        </div>
      </article>
    </div>

    <BaseModal
      :open="Boolean(activeArticle)"
      labelled-by="news-modal-title"
      :close-aria-label="t('news.closeArticleAria')"
      max-width="800px"
      @close="closeArticleModal"
    >
      <template v-if="activeArticle" #header>
        <div class="modal-meta-row">
          <span class="news-category">{{ getArticleCategory(activeArticle) }}</span>
          <span class="news-date">{{ getArticleDate(activeArticle) }}</span>
        </div>
        <h3 id="news-modal-title" class="modal-header-title">{{ getArticleTitle(activeArticle) }}</h3>
      </template>

      <div class="modal-images-box" v-if="activeArticle.images && activeArticle.images.length">
        <img :src="activeArticle.images[0]" :alt="getArticleTitle(activeArticle)" decoding="async" class="modal-img" />
      </div>

      <div class="modal-details">
        <h4>{{ t('news.articleContent') }}</h4>
        <p>{{ getArticleContent(activeArticle) }}</p>
      </div>
    </BaseModal>
  </section>
</template>

<style scoped>
.news-section {
  padding: 4rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
  scroll-margin-top: calc(var(--navbar-height, 64px) + var(--alert-height, 0px) + 1rem);
  box-sizing: border-box;
}

.news-section > h2 {
  font-family: var(--font-title);
  font-size: 2rem;
  color: var(--accent-text);
  margin-bottom: 2rem;
  text-align: left;
}

.news-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.news-card {
  background: var(--nav-bg);
  border: 1px solid var(--accent-color);
  border-radius: 12px;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  box-shadow: 0 0 15px rgba(0, 0, 0, 0.2);
  transition: all 0.3s ease;
  cursor: pointer;
  box-sizing: border-box;
  text-align: left;
  min-width: 0;
}

.news-card:hover,
.news-card:focus-visible {
  box-shadow: 0 0 20px var(--accent-color);
  transform: translateY(-3px);
}

.news-header-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.news-category {
  font-family: var(--font-title);
  font-size: 0.7rem;
  color: var(--accent-text);
  background: color-mix(in srgb, var(--accent-color) 15%, transparent);
  border: 1px solid var(--accent-color);
  padding: 0.1rem 0.5rem;
  border-radius: 4px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.news-date {
  font-size: 0.75rem;
  opacity: 0.7;
  font-family: var(--font-title);
}

.news-card h3 {
  font-family: var(--font-title);
  font-size: 1.2rem;
  color: var(--text-color);
  margin: 0;
  overflow-wrap: anywhere;
}

.news-card p {
  font-size: 0.9rem;
  opacity: 0.85;
  margin: 0;
  line-height: 1.5;
  color: var(--text-color);
}

.news-read-more {
  margin-top: auto;
}

.news-read-more-btn {
  background: transparent;
  border: none;
  padding: 0.15rem 0;
  font-family: var(--font-title);
  font-size: 0.8rem;
  color: var(--accent-text);
  letter-spacing: 0.5px;
  cursor: pointer;
}

.news-read-more-btn:hover {
  text-decoration: underline;
}

.modal-meta-row {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.modal-header-title {
  font-family: var(--font-title);
  font-size: 1.6rem;
  color: var(--text-color);
  margin: 0;
  text-align: left;
  overflow-wrap: anywhere;
}

.modal-images-box {
  width: 100%;
  height: 280px;
  background: color-mix(in srgb, var(--accent-color) 5%, rgba(0, 0, 0, 0.8));
  border: 1px solid var(--accent-color);
  border-radius: 8px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.modal-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.modal-details {
  background: color-mix(in srgb, var(--text-color) 3%, transparent);
  border: 1px solid color-mix(in srgb, var(--accent-color) 30%, transparent);
  border-left: 3px solid var(--accent-color);
  border-radius: 8px;
  padding: 1.2rem;
}

.modal-details h4 {
  font-family: var(--font-title);
  font-size: 0.9rem;
  color: var(--accent-text);
  margin-bottom: 0.5rem;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.modal-details p {
  font-size: 0.95rem;
  line-height: 1.6;
  opacity: 0.9;
  color: var(--text-color);
  margin: 0;
  overflow-wrap: anywhere;
}

@media (max-width: 1024px) and (min-width: 769px) {
  .news-section {
    padding: 3.5rem 1.75rem;
  }

  .news-grid {
    grid-template-columns: repeat(auto-fit, minmax(270px, 1fr));
    gap: 1.5rem;
  }
}

@media (max-width: 768px) {
  .news-section {
    padding: 3rem 1.25rem;
  }

  .news-section > h2 {
    font-size: clamp(1.4rem, 5vw, 1.8rem);
    margin-bottom: 1.5rem;
  }

  .news-grid {
    grid-template-columns: 1fr;
    gap: 1.25rem;
  }

  .news-card {
    padding: 1.5rem;
  }

  .modal-header-title {
    font-size: 1.3rem;
  }

  .modal-images-box {
    height: 200px;
  }
}

@media (max-width: 480px) {
  .news-section {
    padding: 2.5rem 1rem;
  }

  .news-card {
    padding: 1.2rem;
  }

  .news-card h3 {
    font-size: 1.1rem;
  }

  .news-card p {
    font-size: 0.85rem;
  }

  .modal-images-box {
    height: 170px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .news-card {
    transition: none !important;
  }

  .news-card:hover,
  .news-card:focus-visible {
    transform: none !important;
  }
}
</style>