<script lang="ts" setup>
import {TabConfig} from "lkt-vue-kernel";

const props = withDefaults(defineProps<{
    tab: TabConfig
    isActive: boolean
}>(), {})

</script>

<template>
    <section
        class="lkt-tab--content"
        role="tabpanel"
    >
        <component
            v-for="element in tab.content"
            :is="element.tag"
            :class="element.class"
            v-bind="element.props"
        />
        <slot/>
    </section>
</template>
