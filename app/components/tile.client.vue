<template>
    <Suspense> 
        <RemoteComponent :tile="data[0]" />
        <template #fallback>
            <div>Loading...</div>
        </template>
    </Suspense>
</template>
<script setup lang="ts">
import "vuetify/styles";
import { VCard, VCardText, VCardActions, VCardTitle } from "vuetify/components/VCard"
import Tooltip from "vuetify/directives/tooltip"
import { createVuetify } from "vuetify"

const vuetify = createVuetify({ components: { VCard, VCardText, VCardActions, VCardTitle }, directives: { Tooltip } })
useNuxtApp().vueApp.use(vuetify)

const response = await fetch("https://dev.savi.org/smesh/api/v3/education/educational_outcomes?geo_id=342&geoloc_id=26900")
const data = await response.json()

const app = useNuxtApp()
const RemoteComponent = defineAsyncComponent(() => app.$federation.loadRemote('saviReportApp/TileDataCard'))
</script>
