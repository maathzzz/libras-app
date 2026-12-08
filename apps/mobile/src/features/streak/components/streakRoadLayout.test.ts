import type { StreakSummary } from '@libras/contracts';

import { streakRoadLayout } from './streakRoadLayout';

// 2026-10-05 is a Monday.
const monday = new Date(2026, 9, 5);

// With this width and no gutter, the days are centered at 5, 15, 25… and today at 55.
const layout = (current: number, status: StreakSummary['status']) =>
  streakRoadLayout({ current, longest: 40, status }, monday, 70, 0);

const doneDays = (current: number, status: StreakSummary['status']) =>
  layout(current, status)
    .past.filter((day) => day.done)
    .map((day) => day.label);

describe('streakRoadLayout', () => {
  it('shows the last five days, today and tomorrow', () => {
    const { past, today, tomorrow } = layout(1, 'done_today');

    expect(past.map((day) => day.label)).toEqual(['qua', 'qui', 'sex', 'sáb', 'dom']);
    expect(today).toMatchObject({ label: 'Hoje', x: 55 });
    expect(tomorrow).toEqual({ label: 'ter', x: 65 });
  });

  it('counts today in the streak once its lesson is done', () => {
    expect(doneDays(3, 'done_today')).toEqual(['sáb', 'dom']);
    expect(layout(3, 'done_today')).toMatchObject({
      today: { state: 'done' },
      walked: { from: 35, to: 55 },
      ahead: { from: 55 },
    });
  });

  it('stops at yesterday while today is still to do', () => {
    expect(doneDays(3, 'at_risk')).toEqual(['sex', 'sáb', 'dom']);
    expect(layout(3, 'at_risk')).toMatchObject({
      today: { state: 'waiting' },
      walked: { from: 25, to: 45 },
      ahead: { from: 45 },
    });
  });

  it('comes in from the edge only when the streak is older than the days shown', () => {
    expect(layout(5, 'at_risk').walked?.from).toBe(5);
    expect(layout(6, 'at_risk').walked?.from).toBeLessThan(0);
    expect(layout(6, 'done_today').walked?.from).toBe(5);
    expect(layout(7, 'done_today').walked?.from).toBeLessThan(0);
  });

  it('has nothing walked on the first day or without a streak', () => {
    expect(layout(1, 'done_today').walked).toBeNull();
    expect(layout(0, 'broken')).toMatchObject({ today: { state: 'start' }, walked: null });
    expect(doneDays(0, 'broken')).toEqual([]);
  });
});
