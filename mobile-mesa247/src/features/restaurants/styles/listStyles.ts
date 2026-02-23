import { StyleSheet } from 'react-native';
import { theme } from '@/src/shared/theme';

export const listStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  listContent: {
    padding: theme.spacing.lg,
    paddingTop: 0,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing.lg,
  },
  errorText: {
    color: '#ef4444',
    textAlign: 'center',
    fontSize: 16,
  }
});