<script lang="ts" setup>
import {TabConfig} from "lkt-vue-kernel";
import {generateRandomString} from "lkt-string-tools";

const props = withDefaults(defineProps<{
    tab: TabConfig
    isActive: boolean
    identifier: string
}>(), {})


const identifier = generateRandomString(8);
</script>

<template>
    <section
        class="lkt-tab--content"
        role="tabpanel"
        :id="`lkt-tabs-${identifier}-${tab.key}`"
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
