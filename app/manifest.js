export default () => ({
  name: 'Varnex Solutions', short_name: 'Varnex', start_url: '/', display: 'standalone',
  background_color: '#1F1D46', theme_color: '#1F1D46',
  icons: [192, 512].map(n => ({ src: `/icon-${n}.png`, sizes: `${n}x${n}`, type: 'image/png' })),
})
