const palette = {
  blue600: '#1677ff',
  blue100: '#e6f4ff',
  blue50: '#f0f7ff',
  green600: '#389e0d',
  green100: '#f6ffed',
  red600: '#cf1322',
  red100: '#fff1f0',
  purple600: '#722ed1',
  ink900: '#141414',
  ink700: '#434343',
  ink500: '#8c8c8c',
  ink300: '#bfbfbf',
  ink100: '#f0f0f0',
  ink50: '#fafafa',
};

const theme = {
  token: {
    colorPrimary: palette.blue600,
    colorSuccess: palette.green600,
    colorError: palette.red600,
    colorWarning: '#faad14',
    colorInfo: palette.blue600,
    colorTextBase: palette.ink900,
    colorBgBase: '#ffffff',
    borderRadius: 6,
    fontFamily:
      "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
  },
  components: {
    Card: {
      headerFontSize: 13,
      headerHeight: 48,
    },
    Button: {
      controlHeight: 36,
      borderRadius: 6,
    },
    Segmented: {
      borderRadius: 6,
    },
  },
};

export { palette };
export default theme;
