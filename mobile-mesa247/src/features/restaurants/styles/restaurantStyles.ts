import { StyleSheet } from 'react-native';
import { theme } from '@/src/shared/theme';

export const restaurantStyles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.card,
    borderRadius: 12,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...theme.shadows.light,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.md,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.text.main,
  },
  category: {
    fontSize: 14,
    color: theme.colors.text.muted,
    marginTop: 2,
  },
  badge: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
    borderRadius: 99,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  content: {
    borderTopWidth: 1,
    borderTopColor: '#f3f4f6', // Separador sutil
    paddingTop: theme.spacing.md,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoText: {
    fontSize: 14,
    color: theme.colors.text.description,
    marginLeft: theme.spacing.xs,
  },
  iconMargin: {
    marginLeft: theme.spacing.md,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: theme.spacing.md,
    gap: 6,
  },
  tag: {
    backgroundColor: '#f9fafb',
    borderWidth: 1,
    borderColor: theme.colors.border,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 2,
    borderRadius: 6,
  },
  tagText: {
    fontSize: 12,
    color: theme.colors.text.muted,
  },
});