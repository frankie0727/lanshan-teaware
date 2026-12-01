try {
  if (localStorage.getItem('lanshan_theme') === 'dark') {
    document.documentElement.classList.add('theme-dark');
  }
} catch (e) {}

tailwind.config = {
  theme: {
    extend: {
      colors: {
        plaster: 'rgb(var(--rgb-plaster) / <alpha-value>)',
        plasterDeep: 'rgb(var(--rgb-plaster-deep) / <alpha-value>)',
        obsidian: 'rgb(var(--rgb-obsidian) / <alpha-value>)',
        ink: 'rgb(var(--rgb-ink) / <alpha-value>)',
        stone: 'rgb(var(--rgb-stone) / <alpha-value>)',
        stoneLight: 'rgb(var(--rgb-stone-light) / <alpha-value>)',
        celadon: 'rgb(var(--rgb-celadon) / <alpha-value>)',
        clay: 'rgb(var(--rgb-clay) / <alpha-value>)',
        hairline: 'var(--color-hairline)'
      },
      fontFamily: {
        serif: ['"Noto Serif TC"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        display: ['"Cormorant Garamond"', '"Noto Serif TC"', 'serif'],
        sans: ['"Inter"', '"Noto Sans TC"', 'sans-serif']
      }
    }
  }
};
