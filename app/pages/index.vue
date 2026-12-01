<template>
  <v-row
    class="justify-center align-center"
  >
    <v-col cols="12">
      <article>
        <section>
          <v-card class="text-center">
            <v-card-title />
            <v-avatar size="162">
              <v-img
                src="/images/miketruso.jpg"
                lazy-src="/images/miketruso.jpg"
                alt="Mike Truso"
                cover
              />
            </v-avatar>
            <v-card-text>
              <p class="text-headline-medium">
                Howdy! I'm a Software Engineer based in St. Paul, MN.
                I love crafting software using Java, Groovy and JavaScript tools.
              </p>
            </v-card-text>
          </v-card>
        </section>
        <v-spacer />
        <section class="my-5">
          <h2 class="text-headline-medium">
            Projects
          </h2>
          <p class="text-headline-small">
            Here are a few things I've been working on in my spare time.
          </p>
          <v-row>
            <v-col
              v-for="article of data"
              :key="article.path"
              cols="12"
              lg="4"
            >
              <ArticleCard :article="article" />
            </v-col>
          </v-row>
        </section>
      </article>
    </v-col>
  </v-row>
</template>

<script setup>
const { data } =  await useAsyncData('projects', () => {
  return queryCollection('projects').order('createdAt', 'DESC').all()
})
</script>
