import type { StreakSummary } from '@libras/contracts';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Line, Path } from 'react-native-svg';

import { colors, spacing, trailColors, type ColorToken } from '@/shared/theme';
import { AppText, Icon } from '@/shared/ui';

import {
  streakRoad as road,
  streakRoadLayout,
  type StreakRoadLayout,
  type TodayState,
} from './streakRoadLayout';

type StreakRoadProps = {
  streak: StreakSummary;
  /** Space between the road's edges and the first and last day. */
  gutter: number;
  today?: Date;
};

const flameColors: Record<TodayState, ColorToken> = {
  done: 'onBright',
  waiting: 'warning',
  start: 'textMuted',
};

// The module map's road with one stop per day: yellow over the days of the streak, dotted
// ahead. It runs off the sides of its card. Decorative: the card carries the accessible label.
// Drawn once its width is known.
export function StreakRoad({ streak, gutter, today = new Date() }: StreakRoadProps) {
  const [width, setWidth] = useState(0);
  const layout = streakRoadLayout(streak, today, width, gutter);
  const days = [...layout.past, layout.today, layout.tomorrow];

  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
    >
      <View style={styles.road}>
        {width > 0 && (
          <>
            <Svg width={width} height={road.height}>
              <Drawing layout={layout} />
            </Svg>
            <View style={[styles.flame, { left: layout.today.x - road.todayRadius }]}>
              <Icon name="streak" size="lg" color={flameColors[layout.today.state]} />
            </View>
          </>
        )}
      </View>
      <View style={[styles.labels, { paddingHorizontal: gutter }]}>
        {days.map((day) => (
          <View key={day.label} style={styles.label}>
            <AppText
              variant="label"
              color={day === layout.today ? 'text' : 'textMuted'}
              align="center"
              numberOfLines={1}
            >
              {day.label}
            </AppText>
          </View>
        ))}
      </View>
    </View>
  );
}

function Drawing({ layout }: { layout: StreakRoadLayout }) {
  const { past, today, tomorrow, walked, ahead } = layout;
  const y = road.centerY;
  const line = { y1: y, y2: y, strokeLinecap: 'round' } as const;

  return (
    <>
      <Line
        {...line}
        x1={ahead.from}
        x2={ahead.to}
        stroke={trailColors.roadBed}
        strokeWidth={road.width}
      />
      <Line
        {...line}
        x1={ahead.from}
        x2={ahead.to}
        stroke={colors.textMuted}
        strokeWidth={road.dots}
        strokeDasharray={road.dotsDash}
      />
      {walked && (
        <Line
          {...line}
          x1={walked.from}
          x2={walked.to}
          stroke={colors.warningDark}
          strokeWidth={road.width}
        />
      )}
      {past.map((day) =>
        day.done ? (
          <DoneDay key={day.label} x={day.x} />
        ) : (
          <Circle key={day.label} cx={day.x} cy={y} r={road.emptyDayRadius} fill={colors.border} />
        ),
      )}
      <Circle
        cx={tomorrow.x}
        cy={y}
        r={road.tomorrowRadius}
        fill={colors.surface}
        stroke={colors.borderStrong}
        strokeWidth={road.outline}
      />
      <Today x={today.x} state={today.state} />
    </>
  );
}

function DoneDay({ x }: { x: number }) {
  return (
    <>
      <Circle cx={x} cy={road.centerY} r={road.dayRadius} fill={colors.warning} />
      <Path
        d={`M${x - 4.5} ${road.centerY + 0.5} l3.2 3.2 l6 -6.5`}
        fill="none"
        stroke={colors.onBright}
        strokeWidth={road.dots}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  );
}

// A raised coin once the lesson is done; a dashed outline while it is still to do, so the
// difference does not depend on color.
function Today({ x, state }: { x: number; state: TodayState }) {
  const y = road.centerY;

  if (state === 'done') {
    return (
      <>
        <Circle cx={x} cy={y + road.todayEdge} r={road.todayRadius} fill={colors.warningDark} />
        <Circle cx={x} cy={y} r={road.todayRadius} fill={colors.warning} />
      </>
    );
  }
  return (
    <Circle
      cx={x}
      cy={y}
      r={road.todayRadius - 1}
      fill={colors.surface}
      stroke={colors[flameColors[state]]}
      strokeWidth={road.outline}
      strokeDasharray={road.todayDash}
    />
  );
}

const styles = StyleSheet.create({
  road: {
    height: road.height,
  },
  flame: {
    position: 'absolute',
    top: road.centerY - road.todayRadius,
    width: road.todayRadius * 2,
    height: road.todayRadius * 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  labels: {
    flexDirection: 'row',
    paddingTop: spacing['3xs'],
  },
  label: {
    flex: 1,
  },
});
