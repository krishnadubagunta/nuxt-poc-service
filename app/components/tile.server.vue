<template>
    <Tile :tile="data[0]" />
</template>
<script setup lang="ts">
const response = await fetch("https://dev.savi.org/smesh/api/v3/education/educational_outcomes?geo_id=342&geoloc_id=26900")
const data = await response.json()

</script>
