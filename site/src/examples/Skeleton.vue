<script setup lang="ts">
import { t } from '../language'
import { PSkeleton, PStack } from '@pome-ui/vue'
</script>

<template>
  <PStack direction="horizontal" align="center" role="status" :aria-label="t('加载中')">
    <PSkeleton circle :height="44"/>
    <PStack>
      <PSkeleton :width="140"/>
      <PSkeleton :width="100" :height="10"/>
    </PStack>
  </PStack>
</template>
