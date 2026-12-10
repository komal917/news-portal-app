import { createContext, useCallback, useContext, useMemo, useRef, useState, type ComponentRef, type ReactNode } from 'react';
import { Modal, Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { Easing, FadeIn, FadeOut } from 'react-native-reanimated';

import { STATES, type StateFilter } from '@/data/stories';
import { useAppState } from '@/state/app-state';
import { useTheme } from '@/theme/theme';

import { Txt } from './txt';

const MENU_W = 156;
const MENU_H = 310.5;

type Anchor = { x: number; y: number; w: number; h: number };
type Ctx = { show: (anchor: Anchor) => void };

const StateMenuContext = createContext<Ctx | null>(null);

export function StateMenuProvider({ children }: { children: ReactNode }) {
  const [anchor, setAnchor] = useState<Anchor | null>(null);
  const value = useMemo(() => ({ show: setAnchor }), []);
  return (
    <StateMenuContext.Provider value={value}>
      {children}
      <StateMenu anchor={anchor} onClose={() => setAnchor(null)} />
    </StateMenuContext.Provider>
  );
}

/** Hook for a button that opens the state dropdown under itself. */
export function useStateMenu() {
  const ctx = useContext(StateMenuContext);
  const anchorRef = useRef<ComponentRef<typeof View>>(null);
  const open = useCallback(() => {
    anchorRef.current?.measureInWindow((x, y, w, h) => ctx?.show({ x, y, w, h }));
  }, [ctx]);
  return { anchorRef, open };
}

function StateMenu({ anchor, onClose }: { anchor: Anchor | null; onClose: () => void }) {
  const { colors, isDark } = useTheme();
  const { stateFilter, setStateFilter } = useAppState();
  const { width, height } = useWindowDimensions();

  if (!anchor) return null;

  // Same placement rule as the prototype: under the button, kept on screen.
  const left = Math.max(10, Math.min(anchor.x, width - MENU_W - 10));
  let top = anchor.y + anchor.h + 6;
  if (top + MENU_H > height - 12) top = Math.max(10, anchor.y - MENU_H - 6);

  const pick = (value: StateFilter) => {
    setStateFilter(value);
    setTimeout(onClose, 140);
  };

  return (
    <Modal transparent visible animationType="none" onRequestClose={onClose} statusBarTranslucent>
      <Pressable style={StyleSheet.absoluteFill} onPress={onClose} accessibilityLabel="Close region menu" />
      <Animated.View
        entering={FadeIn.duration(180).easing(Easing.out(Easing.quad))}
        exiting={FadeOut.duration(120)}
        style={[
          styles.menu,
          {
            left,
            top,
            backgroundColor: isDark ? '#1A1A1A' : '#FFFFFF',
            shadowOpacity: isDark ? 0.35 : 0.12,
          },
        ]}>
        {STATES.map((item, i) => {
          const selected = item.value === stateFilter;
          return (
            <Pressable
              key={item.value}
              onPress={() => pick(item.value)}
              accessibilityRole="menuitem"
              accessibilityState={{ selected }}
              style={({ pressed }) => [styles.item, i === 0 && styles.first, pressed && { opacity: 0.6 }]}>
              <Txt
                f={i === 0 ? 'mr800' : 'mr600'}
                s={i === 0 ? 17.5 : 15}
                ls={i === 0 ? 0.27 : 0.5}
                c={selected ? colors.red : isDark ? '#6D6D6D' : '#8E8574'}>
                {item.label}
              </Txt>
            </Pressable>
          );
        })}
      </Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  menu: {
    position: 'absolute',
    width: MENU_W,
    height: MENU_H,
    borderRadius: 11.8,
    paddingTop: 9.4,
    paddingLeft: 27.2,
    shadowColor: '#1E1E1E',
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 10 },
    elevation: 10,
  },
  item: {
    height: 31.8,
    justifyContent: 'center',
  },
  first: {
    height: 36,
  },
});
