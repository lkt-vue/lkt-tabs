declare namespace _default {
    let plugins: import("vite").Plugin<vue.Api>[];
    namespace resolve {
        let alias: {
            '@': string;
            '@test': string;
        };
    }
    namespace build {
        export namespace lib {
            let entry: string;
            let name: string;
            function fileName(format: any): string;
        }
        export { outDir };
        export let minify: boolean;
        export namespace rollupOptions {
            let external: string[];
            namespace output {
                let globals: {
                    vue: string;
                    "lkt-string-tools": string;
                    "lkt-session": string;
                    "lkt-vue-kernel": string;
                };
                let sourcemapExcludeSources: boolean;
            }
        }
    }
    namespace test {
        namespace coverage {
            let reporter: string[];
        }
        function resolveSnapshotPath(testPath: any, snapExtension: any): string;
    }
}
export default _default;
import vue from '@vitejs/plugin-vue';
declare const outDir: string;
