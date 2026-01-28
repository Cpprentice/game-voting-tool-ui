<template>
    <v-container fluid ><!-- style="height: calc(100vh - 428px) !important; display: flex; " overflow-y: auto;-->
    <!-- <div style="height: calc(100vh - 232px) !important; display: flex; width: 100%;"> -->
      <!--<v-row>
        <v-col class="responsive-gamelist">
          <v-row>
          <v-col
            v-for="(image, index) in items"
            :key="index"
            :cols="columnSize" 
          >
            <v-img v-if="isLargeScreen" :src="image.src" height="100%"/><!--aspect-ratio="1" -- >
            <v-img v-if="!isLargeScreen" :src="image.srcUpright" height="100%"/><!--aspect-ratio="1" -- >
          </v-col>
        </v-row>
        </v-col>
      </v-row>-->
      <v-row>
        <v-col cols="12">
          <div :class="responsiveGridSize" style="width: 100%;">
            <div
              v-for="image in items"
              :key="image.id"
            >
              <v-img :src="image.coverUrl" height="100%"  
                @dragover.prevent
                @dragstart="onDragStart(image, $event)"
              />
            </div>
          </div>
        </v-col>
      </v-row>
      
      <!-- <v-virtual-scroll
        :items="items"
        _height="800"
        item-height="230"
      >
        <template v-slot:default="{ item }">
          <v-list-item style="height: 230px">
            <v-img
              :src=item.src
              class="text-right pa-2 mx-auto my-auto"
              height="215"
              width="460"
              cover
            >
              <v-btn
                icon="mdi-heart-outline"
              ></v-btn>
            </v-img>
          </v-list-item>
        </template>
      </v-virtual-scroll> -->
      
      <!-- <v-item-group v-model="selection" multiple style="flex-grow: 1">
        <div class="lan-scroller-outer">
          <div class="lan-scroller-container">
            <v-row justify="center">
              <v-col v-for="(item, i) in items" :key="i" cols="12" lg="6">
                <v-item v-slot="{ isSelected, toggle }">
                  <v-img
                    :src=item.src
                    class="text-right pa-2 mx-auto"
                    width="100%"
                    
                    @click="toggle"
                  >
                  < !-- height="215" width="460" cover -- >
                    <v-btn
                      :icon="isSelected ? 'mdi-heart' : 'mdi-heart-outline'"
                    ></v-btn>
                  </v-img>
                </v-item>
              </v-col>
            </v-row>
          </div>
        </div>
      </v-item-group> -->
    </v-container>
</template>
  
<script setup lang="ts">

import { ref, computed, onMounted } from 'vue';
import type { Ref } from 'vue';
import { useDisplay } from 'vuetify';
import { gameApi } from '@/providers/gvtApiProvider';
import { type Game } from '@cpprentice/gvt-client-api';

type HasCoverUrl = {
  coverUrl: string;
};

const { width } = useDisplay()

const isLargeScreen = computed(() => width.value >= 1500)
const columnSize = computed(() => width.value < 1800 ? 2 : 1)
const responsiveGridSize = computed(() => {
  if (width.value < 1200) return 'grid-6'
  else if (width.value < 1350) return 'grid-7'
  else if (width.value < 1500) return 'grid-8'
  else if (width.value < 1650) return 'grid-9'
  else if (width.value < 1800) return 'grid-10'
  else if (width.value < 1950) return 'grid-11'
  else return 'grid-12'
})

function onDragStart(item: HasCoverUrl, event: DragEvent) {
    console.log('Drag started');
    if (!event.dataTransfer) throw new Error('Missing dataTransfer')
    // You can set data here
    event.dataTransfer.setData('application/json', JSON.stringify(item));
}

// function repeatArray<T>(arr: T[], n: number): T[] {
//   return ([] as T[]).concat(...Array.from({ length: n }, () => arr));
// }

const items = ref<Game[]>([]);
const selection = ref([]);

// async function fetchGames() {
//   items.value = await gameApi.getGames();
// }
// fetchGames();

// const items = ref(repeatArray([
//   { src: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/281990/header.jpg?t=1513960329', coverUrl: 'https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/281990/library_600x900.jpg' },
//   { src: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/469600/header.jpg?t=1733038104', coverUrl: 'https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/469600/library_600x900.jpg' },
//   { src: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1144200/header.jpg?t=1733038104', coverUrl: 'https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1144200/library_600x900.jpg' },
//   { src: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/238960/header.jpg?t=1733038104', coverUrl: 'https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/238960/library_600x900.jpg' },
//   { src: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/231430/header.jpg?t=1733038104', coverUrl: 'https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/231430/library_600x900.jpg' },
// ], 10));

onMounted(async () => {
  const games = await gameApi().getGames();
  items.value = games;
});

</script>
  
<style lang="scss" scoped>
@media (min-width: 1024px) {
  .responsive-gamelist {
    margin-left: 0%;
    -ms-flex: 0 0 100%;
    flex: 0 0 100%;
    max-width: 100%;
  }
}


@media (min-width: 1200px) {
  .responsive-gamelist {
    margin-left: 8.333333%;
    -ms-flex: 0 0 83.333333%;
    flex: 0 0 83.333333%;
    max-width: 83.333333%;
  }
}


/* @media (min-width: 1500px) {
  .responsive-gamelist {
    margin-left: 16.666667%;
    -ms-flex: 0 0 66.666667%;
    flex: 0 0 66.666667%;
    max-width: 66.666667%;
  }
} */


@media (min-width: 1500px) {
  .responsive-gamelist {
    margin-left: 0%;
    -ms-flex: 0 0 100%;
    flex: 0 0 100%;
    max-width: 100%;
  }
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
  gap: 8px;
}
.grid-item {
  background-color: #f5f5f5;
  padding: 16px;
  text-align: center;
}

// SCSS/SASS version
$max-columns: 20;

@for $i from 1 through $max-columns {
  .grid-#{$i} {
    display: grid;
    grid-template-columns: repeat(#{$i}, 1fr);
    gap: 8px;
  }
}

</style>