<script>
import Title from './sections/Title.vue'
import Carousel from './sections/Carousel.vue'
import Abstract from './sections/Abstract.vue'
import Method from './sections/Method.vue'
import Results from './sections/Results.vue'
import BibTeX from './sections/BibTeX.vue'

export default {
  components: {
    Title,
    Carousel,
    Abstract,
    Method,
    Results,
    BibTeX,
  }
}
</script>

<template>
  <Title />
  <Carousel />
  <Abstract />
  <Method />
  <Results />
  <BibTeX />
</template>
