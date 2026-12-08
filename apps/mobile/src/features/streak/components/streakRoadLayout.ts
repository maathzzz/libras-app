import type { StreakSummary } from '@libras/contracts';

// Geometry of the streak's road, in points. Today is the biggest stop.
export const streakRoad = {
  height: 52,
  centerY: 24,
  width: 12,
  dots: 2.5,
  dotsDash: [0.1, 8],
  dayRadius: 11,
  emptyDayRadius: 4,
  tomorrowRadius: 7,
  todayRadius: 21,
  todayEdge: 4,
  outline: 3,
  // Ten dashes around the outline of a day still to do.
  todayDash: [7, 5.57],
} as const;

const weekDays = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'] as const;

const pastDays = 5;
const columns = pastDays + 2;

// Far enough past the card's edge to hide the road's round end.
const overflow = streakRoad.width;

/** `waiting`: today's lesson keeps the streak alive. `start`: it begins a new one. */
export type TodayState = 'done' | 'waiting' | 'start';

const todayStates: Record<StreakSummary['status'], TodayState> = {
  done_today: 'done',
  at_risk: 'waiting',
  broken: 'start',
};

type Stop = { label: string; x: number };
type Stretch = { from: number; to: number };

export type StreakRoadLayout = {
  past: (Stop & { done: boolean })[];
  today: Stop & { state: TodayState };
  tomorrow: Stop;
  /** Days already walked; null without a streak. */
  walked: Stretch | null;
  /** Dotted road still to walk. */
  ahead: Stretch;
};

// The last five days, today and tomorrow. Not the calendar week: that would look empty every
// Monday, however long the streak is. The streak counts consecutive days, so which days are
// done follows from its length alone. `today` is the device's date, the same "day" the BFF
// uses for the streak.
export function streakRoadLayout(
  { current, status }: StreakSummary,
  today: Date,
  width: number,
  gutter: number,
): StreakRoadLayout {
  const columnWidth = (width - gutter * 2) / columns;
  const stop = (index: number): Stop => ({
    label: weekDays[(today.getDay() + index - pastDays + 7) % 7] ?? '',
    x: gutter + columnWidth * (index + 0.5),
  });

  const state = todayStates[status];
  const doneBeforeToday = state === 'done' ? current - 1 : current;
  const todayStop = { ...stop(pastDays), label: 'Hoje', state };
  const past = Array.from({ length: pastDays }, (_, index) => ({
    ...stop(index),
    done: pastDays - index <= doneBeforeToday,
  }));

  const firstDone = past.find((day) => day.done);
  const yesterdayX = stop(pastDays - 1).x;
  const walked = firstDone && {
    // A streak older than the days shown comes in from the card's edge.
    from: doneBeforeToday > pastDays ? -overflow : firstDone.x,
    to: state === 'done' ? todayStop.x : yesterdayX,
  };

  return {
    past,
    today: todayStop,
    tomorrow: stop(pastDays + 1),
    walked: walked ?? null,
    ahead: { from: state === 'waiting' ? yesterdayX : todayStop.x, to: width + overflow },
  };
}
