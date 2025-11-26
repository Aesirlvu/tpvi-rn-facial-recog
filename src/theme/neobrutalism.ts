import { StyleSheet } from 'react-native';

export const COLORS = {
  primary: '#FF3333',
  primaryForeground: '#FFFFFF',
  secondary: '#FFFF00',
  secondaryForeground: '#000000',
  base0: '#FFFFFF',
  base900: '#000000',
  accentBlue: '#0055FF',
  accentGreen: '#00C06A',
  error: '#FF0000',
};

export const BORDER_WIDTH = 3;
export const CARD_MAX_WIDTH = 400;

export const SHADOWS = {
  hard: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 1, 
    shadowRadius: 0, 
    elevation: 0, 
  },
  none: {
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  }
};

export const TYPOGRAPHY = {
  title: {
    fontSize: 28,
    fontWeight: 'bold' as 'bold',
    textTransform: 'uppercase' as 'uppercase',
    color: COLORS.base900,
    letterSpacing: -1,
  },
  subtitle: {
    fontSize: 20,
    fontWeight: '600' as '600', 
    color: COLORS.base900,
    letterSpacing: -0.5,
  },
  body: {
    fontSize: 16,
    fontWeight: '400' as '400',
    color: COLORS.base900,
  },
  button: {
    fontSize: 18,
    fontWeight: 'bold' as 'bold',
    textTransform: 'uppercase' as 'uppercase',
  }
};

export const COMMON_STYLES = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primaryForeground,
  },
  border: {
    borderWidth: BORDER_WIDTH,
    borderColor: COLORS.base900,
  },
  hardShadow: {
    shadowColor: COLORS.base900,
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 0,
  }
});
