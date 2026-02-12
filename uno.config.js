import {
  defineConfig,
  presetUno,
  presetAttributify,
  presetIcons,
  transformerDirectives,
  transformerVariantGroup,
} from 'unocss'

export default defineConfig({
  presets: [
    presetUno(),
    presetAttributify(),
    presetIcons(),
  ],
  transformers: [
    transformerDirectives(),
    transformerVariantGroup(),
  ],
  theme: {
    colors: {
      primary: '#4A5568',
      secondary: '#A0AEC0',
      accent: '#5A7C9E',
      beige: '#F5F1E8',
      steel: '#718096',
      blueprint: '#E8F1F5',
    },
    fontFamily: {
      sans: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
      architectural: ['Cinzel', 'serif'],
    },
  },
})
