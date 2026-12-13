export type NomeDeCor = 'ambar' | 'amarelo' | 'ciano' | 'magenta' | 'verde' | 'azul'

declare module 'claude-code' {
  interface PluginState {
    'tema-arckhe': { ligado: boolean; projeto: string; hora: string }
  }
}
