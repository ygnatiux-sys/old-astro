/** @type {import('tailwindcss').Config} */
export default {
    content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
    theme: {
        extend: {
            colors: {
                obsidian: '#0a0a0c',
                'off-white': '#eef0f2',
                amber: '#e67e22',
                lila: '#9b5de5',
                neon: '#ccff00',
                cyan: '#00e5ff',
                natgeo: '#ffcc00',
                blood: '#d90429',
                // Colores estructurales del TGP Project
                'tgp-void': '#0a0a0c', 
                'tgp-bone': '#eef0f2',
            },
            fontFamily: {
                // Fuentes Base
                sans: ['Plus Jakarta Sans', 'sans-serif'],
                inter: ['Inter', 'sans-serif'],
                garamond: ['Cormorant Garamond', 'serif'],
                baskerville: ['Libre Baskerville', 'serif'],
                cinzel: ['Cinzel', 'serif'],
                ebgaramond: ['EB Garamond', 'serif'],
                
                // Directorio Completo de Fuentes por "Vibe"
                'league-spartan': ['League Spartan', 'sans-serif'],
                'open-sans': ['Open Sans', 'sans-serif'],
                'oswald': ['Oswald', 'sans-serif'],
                'pt-serif': ['PT Serif', 'serif'],
                'anonymous-pro': ['Anonymous Pro', 'monospace'],
                'playfair': ['Playfair Display', 'serif'],
                'source-serif': ['Source Serif 4', 'serif'],
                'zilla-slab': ['Zilla Slab', 'serif'],
                'abril': ['Abril Fatface', 'serif'],
                'courier': ['Courier Prime', 'monospace'],
                'fjalla': ['Fjalla One', 'sans-serif'],
                'josefin': ['Josefin Sans', 'sans-serif'],
                'merriweather': ['Merriweather', 'serif'],
                'anton': ['Anton', 'sans-serif'],
                'roboto-condensed': ['Roboto Condensed', 'sans-serif'],
                'teko': ['Teko', 'sans-serif'],
                'alice': ['Alice', 'serif'],
                'crimson-pro': ['Crimson Pro', 'serif'],
                'eb-garamond': ['EB Garamond', 'serif'],
                'im-fell': ['IM Fell English', 'serif'],
                'archivo-black': ['Archivo Black', 'sans-serif'],
                'chakra-petch': ['Chakra Petch', 'sans-serif'],
                'ibm-plex': ['IBM Plex Sans', 'sans-serif'],
                'space-grotesk': ['Space Grotesk', 'sans-serif'],
                'cormorant': ['Cormorant Garamond', 'serif'],
                'lora': ['Lora', 'serif'],
                'montserrat': ['Montserrat', 'sans-serif'],
                'libre-baskerville': ['Libre Baskerville', 'serif'],
                'source-sans': ['Source Sans 3', 'sans-serif']
            },
            letterSpacing: {
                widest: '.2em',
                superwide: '.3em',
            }
        },
    },
    plugins: [
        require('@tailwindcss/typography'),
    ],
}