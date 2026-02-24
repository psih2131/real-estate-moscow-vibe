<template>
  <footer class="footer">
    <div class="container footer__inner">
      <div class="footer__top">
        <div class="footer__brand">
          <NuxtLink to="/" class="footer__logo">
            <span class="footer__logo-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
            </span>
            <span class="footer__logo-text">Удобный Дом</span>
          </NuxtLink>
          <p class="footer__tagline">
            Портал недвижимости. Новостройки и частный сектор в одном месте.
          </p>
        </div>

        <nav class="footer__col">
          <h4 class="footer__col-title">Новостройки</h4>
          <ul class="footer__links">
            <li><NuxtLink to="/objects" class="footer__link">Каталог ЖК</NuxtLink></li>
            <li><NuxtLink to="/objects/category/zhk" class="footer__link">Жилые комплексы</NuxtLink></li>
          </ul>
        </nav>

        <nav class="footer__col">
          <h4 class="footer__col-title">Частный сектор</h4>
          <ul class="footer__links">
            <li><NuxtLink to="/private" class="footer__link">Каталог</NuxtLink></li>
          </ul>
        </nav>

        <nav class="footer__col">
          <h4 class="footer__col-title">Информация</h4>
          <ul class="footer__links">
            <li><NuxtLink to="/blog" class="footer__link">Блог</NuxtLink></li>
            <li><NuxtLink to="/docs/politika-konfidencialnosti" class="footer__link">Политика конфиденциальности</NuxtLink></li>
            <li><NuxtLink to="/docs/polzovatelskoe-soglashenie" class="footer__link">Пользовательское соглашение</NuxtLink></li>
          </ul>
        </nav>

        <div class="footer__col footer__col--contacts">
          <h4 class="footer__col-title">Контакты</h4>
          <p class="footer__contact">+7 (495) 123-45-67</p>
          <p class="footer__contact">info@udobny-dom.ru</p>
        </div>
      </div>

      <div class="footer__bottom">
        <p class="footer__copyright">© {{ currentYear }} Удобный Дом. Все права защищены.</p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const currentYear = new Date().getFullYear()
</script>
