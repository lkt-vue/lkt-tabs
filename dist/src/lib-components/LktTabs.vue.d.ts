import { TabConfig, TabsConfig, ValidTabKey } from "lkt-vue-kernel";
declare var __VLS_9: string, __VLS_10: {};
type __VLS_Slots = {} & {
    [K in NonNullable<typeof __VLS_9>]?: (props: typeof __VLS_10) => any;
};
declare const __VLS_component: import("vue").DefineComponent<TabsConfig, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "update:modelValue": (...args: any[]) => void;
}, string, import("vue").PublicProps, Readonly<TabsConfig> & Readonly<{
    "onUpdate:modelValue"?: ((...args: any[]) => any) | undefined;
}>, {
    id: string;
    modelValue: ValidTabKey;
    navStartButtons: Array<import("lkt-vue-kernel").ButtonConfig>;
    navEndButtons: Array<import("lkt-vue-kernel").ButtonConfig>;
    useSession: boolean;
    cacheLifetime: number;
    tabs: Array<TabConfig>;
    titles: import("lkt-vue-kernel").LktObject;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: __VLS_WithSlots<typeof __VLS_component, __VLS_Slots>;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
