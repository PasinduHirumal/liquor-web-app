import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

const MUI_STYLE_EXPORTS = new Set([
  'THEME_ID',
  'adaptV4Theme',
  'alpha',
  'createColorScheme',
  'createStyles',
  'createTheme',
  'css',
  'darken',
  'decomposeColor',
  'duration',
  'easing',
  'emphasize',
  'experimental_extendTheme',
  'experimental_sx',
  'extendTheme',
  'getContrastRatio',
  'getLuminance',
  'getOverlayAlpha',
  'hexToRgb',
  'hslToRgb',
  'keyframes',
  'lighten',
  'makeStyles',
  'recomposeColor',
  'responsiveFontSizes',
  'rgbToHex',
  'shouldSkipGeneratingVar',
  'styled',
  'ThemeProvider',
  'useTheme',
  'useThemeProps',
  'withStyles',
  'withTheme',
])

const toKebabCase = (name) =>
  name
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1-$2')
    .toLowerCase()

const parseNamedSpecifiers = (raw) =>
  raw
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => {
      const match = part.match(/^(\w+)(?:\s+as\s+(\w+))?$/)
      if (!match) return null
      return { imported: match[1], local: match[2] || match[1] }
    })

function optimizeBarrelImports() {
  const barrelRe =
    /^([ \t]*)import\s*\{([^{}]*)\}\s*from\s*['"](antd|@mui\/material|@mui\/icons-material|@ant-design\/icons|lucide-react|react-feather|react-bootstrap-icons)['"]\s*;?/gm

  return {
    name: 'optimize-barrel-imports',
    enforce: 'pre',
    transform(code, id) {
      const normId = id.replace(/\\/g, '/')
      if (!normId.includes('/src/') || !/\.(jsx?|tsx?)$/.test(normId)) return null

      let changed = false
      const output = code.replace(barrelRe, (full, indent, specifiersRaw, pkg) => {
        const specs = parseNamedSpecifiers(specifiersRaw)
        if (!specs.length || specs.some((s) => s === null)) return full

        if (pkg === 'antd') {
          if (specs.some((s) => s.imported === 'unstableSetRender')) return full
          changed = true
          return specs
            .map((s) => `${indent}import ${s.local} from "antd/es/${toKebabCase(s.imported)}";`)
            .join('\n')
        }

        if (pkg === '@mui/material') {
          changed = true
          const styleSpecs = []
          const lines = []
          for (const s of specs) {
            if (MUI_STYLE_EXPORTS.has(s.imported)) {
              styleSpecs.push(s.local === s.imported ? s.imported : `${s.imported} as ${s.local}`)
            } else {
              lines.push(`${indent}import ${s.local} from "@mui/material/${s.imported}";`)
            }
          }
          if (styleSpecs.length) {
            lines.push(`${indent}import { ${styleSpecs.join(', ')} } from "@mui/material/styles";`)
          }
          return lines.join('\n')
        }

        if (pkg === '@mui/icons-material') {
          changed = true
          return specs
            .map((s) => `${indent}import ${s.local} from "@mui/icons-material/${s.imported}";`)
            .join('\n')
        }

        if (pkg === '@ant-design/icons') {
          if (specs.some((s) => s.imported === 'IconProvider' || s.imported === 'createFromIconfontCN')) {
            return full
          }
          changed = true
          return specs
            .map((s) => `${indent}import ${s.local} from "@ant-design/icons/es/icons/${s.imported}";`)
            .join('\n')
        }

        if (pkg === 'lucide-react') {
          changed = true
          return specs
            .map((s) => `${indent}import ${s.local} from "lucide-react/dist/esm/icons/${toKebabCase(s.imported)}";`)
            .join('\n')
        }

        if (pkg === 'react-feather') {
          changed = true
          return specs
            .map((s) => `${indent}import ${s.local} from "react-feather/dist/icons/${toKebabCase(s.imported)}";`)
            .join('\n')
        }

        if (pkg === 'react-bootstrap-icons') {
          changed = true
          return specs
            .map((s) => `${indent}import ${s.local} from "react-bootstrap-icons/dist/icons/${toKebabCase(s.imported)}";`)
            .join('\n')
        }

        return full
      })

      return changed ? { code: output, map: null } : null
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [optimizeBarrelImports(), react(), tailwindcss()],
  server: {
    port: 4672
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          const normId = id.replace(/\\/g, '/')
          if (!normId.includes('/node_modules/')) return undefined

          if (
            normId.includes('/node_modules/react/') ||
            normId.includes('/node_modules/react-dom/') ||
            normId.includes('/node_modules/react-router') ||
            normId.includes('/node_modules/scheduler/') ||
            normId.includes('/node_modules/zustand/')
          ) {
            return 'react-vendor'
          }
          if (
            normId.includes('/node_modules/@popperjs/') ||
            normId.includes('/node_modules/react-transition-group/') ||
            normId.includes('/node_modules/dom-helpers/') ||
            normId.includes('/node_modules/prop-types/') ||
            normId.includes('/node_modules/clsx/') ||
            normId.includes('/node_modules/classnames/') ||
            normId.includes('/node_modules/@babel/runtime/')
          ) {
            return 'vendor-utils'
          }
          if (normId.includes('/node_modules/@mui/') || normId.includes('/node_modules/@emotion/')) {
            return 'mui-vendor'
          }
          if (
            normId.includes('/node_modules/bootstrap/') ||
            normId.includes('/node_modules/react-bootstrap/') ||
            normId.includes('/node_modules/@restart/')
          ) {
            return 'bootstrap-vendor'
          }
          if (normId.includes('/node_modules/leaflet/') || normId.includes('/node_modules/react-leaflet/')) {
            return 'maps-vendor'
          }
          if (normId.includes('/node_modules/react-slick/') || normId.includes('/node_modules/slick-carousel/')) {
            return 'carousel-vendor'
          }
          return undefined
        },
      },
    },
  },
})
