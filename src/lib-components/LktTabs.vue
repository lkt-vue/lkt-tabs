<script lang="ts" setup>
import LktTab from "../components/LktTab.vue";
import {computed, onMounted, ref, watch} from 'vue';
import {loadSelectedTabFromSession} from "../functions/functions";
import {
    ButtonType,
    ClickEventArgs,
    getDefaultValues,
    MenuConfig,
    MenuEntryConfig,
    MenuEntryType,
    MenuType,
    TabConfig,
    Tabs,
    TabsConfig,
    ValidTabKey
} from "lkt-vue-kernel";
import {generateRandomString} from "lkt-string-tools";

const props = withDefaults(defineProps<TabsConfig>(), getDefaultValues(Tabs));

const emit = defineEmits([
    'update:modelValue'
])

const identifier = generateRandomString(8);

const Value = ref(<ValidTabKey>'');

if (props.useSession) {
    if (!props.id) {
        console.warn('[LKT Tabs] You\'re trying to use session provided tabs without the required id. Please, add id attr');
    }

    let sessionVal = loadSelectedTabFromSession(props.id);
    if (sessionVal) Value.value = sessionVal;
}

watch(() => props.modelValue, (newVal, oldVal) => {
    if (typeof newVal === "string") {
        Value.value = newVal;
    }
})

watch(Value, (newVal, oldVal) => {
    emit('update:modelValue', newVal);
})

const classes = computed(() => {
    let r: Array<string> = [];
    if (props.class) r.push(props.class);
    return r.join(' ');
});

const computedMenuConfig = computed(() => {

    let modelValue: Array<MenuEntryConfig> = [];

    props.navStartButtons?.forEach(button => {
        modelValue.push({
            type: MenuEntryType.Button,
            button,
        })
    });

    if (props.tabs.length > 1){
        props.tabs.map((tab: TabConfig) => {
            const selected = Value.value === tab.key;
            return <MenuEntryConfig>{
                key: tab.key,
                type: MenuEntryType.Button,
                button: {
                    ...tab.button,
                    type: ButtonType.Tab,
                    text: tab.button.text ?? tab.key,
                    class: selected ? 'is-active-tab' : '',
                    anchor: {
                        to: tab.hash ? `#${tab.hash}` : undefined
                    },
                    aria: {
                        controls: `lkt-tabs-${identifier}-${tab.key}`,
                        selected,
                    },
                    events: {
                        click: (args: ClickEventArgs) => {
                            if (typeof tab.button.events?.click === 'function') {
                                tab.button.events?.click(args);
                            }

                            Value.value = tab.key;
                        }
                    }
                }
            }
        }).forEach(entry => modelValue.push(entry));
    }

    props.navEndButtons?.forEach(button => {
        modelValue.push({
            type: MenuEntryType.Button,
            button,
        })
    });


    return <MenuConfig>{
        menuKey: `tabs-menu-${props.id}`,
        type: MenuType.TabList,
        modelValue,
        renderOutside: false,
    }
})

onMounted(() => {
    if (!Value.value && props.tabs.length > 0) {
        Value.value = props.tabs[0].key;
    }
})
</script>


<template>
    <div class="lkt-tabs" v-bind:class="classes">
        <lkt-menu v-if="computedMenuConfig?.modelValue?.length > 0" v-bind="computedMenuConfig" class="lkt-tabs--list"/>
        <div class="lkt-tabs--content" :class="contentClass">
            <template v-for="tab in tabs">
                <lkt-tab
                    v-show="Value === tab.key"
                    v-bind="{
                        tab,
                        isActive: Value === tab.key,
                        identifier
                    }"
                >
                    <slot v-bind:name="'tab-' + tab.key"/>
                </lkt-tab>
            </template>
        </div>
    </div>
</template>