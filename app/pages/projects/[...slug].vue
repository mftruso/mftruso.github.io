<template>
  <v-row>
    <v-col>
      <nuxt-link
        to="/"
        class="back-link"
      >
        <v-icon
          size="x-small"
        >
          mdi-arrow-left
        </v-icon> Home
      </nuxt-link>
      <h1 v-if="error">
        Couldn't load this project. Please try again later.
      </h1>
      <h1 v-else-if="!page">
        Document not found
      </h1>
      <article v-else>
        <h1>{{ page.title }}</h1>
        <p>{{ page.description }}</p>
        <ContentRenderer :value="page" />
        <div>
          <v-btn
            v-if="page.link"
            color="primary"
            :href="page.link"
            target="_blank"
            variant="text"
          >
            View Project <v-icon size="small">
              mdi-open-in-new
            </v-icon>
          </v-btn>
          <v-img
            v-if="page.img"
            :src="page.img"
            :alt="page.alt"
          />
        </div>
      </article>
    </v-col>
  </v-row>
</template>

<script setup>
const route = useRoute()

// Content 3 stores lowercase paths without a trailing slash
const contentPath = route.path.replace(/\/+$/, '').toLowerCase()

const { data: page, error } = await useAsyncData(`project-${contentPath}`, () => {
  return queryCollection('projects').path(contentPath).first()
})
</script>

<style lang="scss" scoped>
.back-link {
  text-decoration: none;
}
</style>