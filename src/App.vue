<script setup lang="ts">


import { supabase } from './lib/supabaseClient';
console.log(supabase)

import { ref } from 'vue';

const productos = ref();


(async () => {
    const { data, error } = await supabase.from('productos').select()
    if (error) console.log(error)

    productos.value = data

    
})()


</script>

<template>
  
<h1>Productos</h1>

<ul>
  <li v-for="pro in productos" :key="pro.id">
    {{ pro.id }} - {{ pro.nombre }}
  </li>
</ul>

</template>

<style scoped>

</style>
