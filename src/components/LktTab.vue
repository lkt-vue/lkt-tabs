<script lang="ts" setup>
import {TabConfig, TabType} from "lkt-vue-kernel";
import {generateRandomString} from "lkt-string-tools";
import {computed, ref, watch} from "vue";

const props = withDefaults(defineProps<{
    tab: TabConfig
    isActive: boolean
    identifier: string
}>(), {})

const identifier = generateRandomString(8);
const lazyloaded = ref(props.isActive);

const computedCanRender = computed(() => {
    if (props.tab.type === TabType.Always) return true;

    if (props.tab.type === TabType.Lazy) {
        return lazyloaded.value;
    }
    return props.isActive;
});

watch(() => props.isActive, (v) => {
    if (v) lazyloaded.value = true;
})
</script>

<template>
    <section
        v-if="computedCanRender"
        class="lkt-tab--content"
        :class="tab.containerClass"
        role="tabpanel"
        :id="`lkt-tabs-${identifier}-${tab.key}`"
    >
        <template v-for="element in tab.content">
            <component
                :is="element.tag"
                :class="element.class"
                v-bind="element.props"
                v-model="element.vModels.modelValue"
            />
        </template>
        <slot/>
    </section>
</template>
