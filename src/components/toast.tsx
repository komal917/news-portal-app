import { Pressable, StyleSheet } from 'react-native';
import Animated, { FadeInDown, FadeOutDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAppState } from '@/state/app-state';
import { useTheme } from '@/theme/theme';

import { Txt } from './txt';

/** Snackbar shown above the tab bar ("Added to Saved", "Removed from Saved · Undo"). */
export function Toast() {
  const { toast, hideToast } = useAppState();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  if (!toast) return null;

  return (
    <Animated.View
      key={toast.id}
      entering={FadeInDown.duration(200).withInitialValues({ transform: [{ translateY: 12 }] })}
      exiting={FadeOutDown.duration(200)}
      pointerEvents="box-none"
      accessibilityLiveRegion="polite"
      style={[styles.toast, { backgroundColor: colors.toastBg, bottom: 96 + Math.max(0, insets.bottom - 22) }]}>
      <Txt f="dm500" s={14} lh={18.2} c={colors.toastText} style={styles.msg}>
        {toast.message}
      </Txt>
      {toast.undo ? (
        <Pressable onPress={toast.undo} hitSlop={8} accessibilityRole="button" style={styles.undo}>
          <Txt f="dm600" s={14} c={colors.red}>
            Undo
          </Txt>
        </Pressable>
      ) : (
        <Pressable onPress={hideToast} style={StyleSheet.absoluteFill} accessibilityLabel="Dismiss" />
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  toast: {
    position: 'absolute',
    left: 16,
    right: 16,
    minHeight: 48,
    borderRadius: 14,
    paddingLeft: 16,
    paddingRight: 8,
    paddingVertical: 6,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
    zIndex: 50,
  },
  msg: {
    flex: 1,
  },
  undo: {
    paddingHorizontal: 6,
    paddingVertical: 8,
  },
});
