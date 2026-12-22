export type Shift = 'D' | 'E' | 'N';
type Week = (Shift | undefined)[];

const NURSES = 6;
const MAX_SHIFTS = 5;
const NEEDED: Shift[] = ['N', 'E', 'D', 'D']; // per day, hardest to place first
const DAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

/** After a night only another night; after an evening no day shift. */
const canFollow = (previous: Shift | undefined, next: Shift) =>
  !(previous === 'N' && next !== 'N') && !(previous === 'E' && next === 'D');

function attempt(): Week[] | undefined {
  const week: Week[] = Array.from({ length: NURSES }, () => Array(7).fill(undefined));
  const worked = Array(NURSES).fill(0);
  for (let day = 0; day < 7; day++) {
    for (const shift of NEEDED) {
      const free = week
        .map((_, i) => i)
        .filter((i) => !week[i][day] && worked[i] < MAX_SHIFTS && canFollow(week[i][day - 1], shift));
      if (!free.length) return undefined;
      // Pick at random among the least-worked, so shifts stay evenly shared.
      const least = Math.min(...free.map((i) => worked[i]));
      const fair = free.filter((i) => worked[i] <= least + 1);
      const nurse = fair[Math.floor(Math.random() * fair.length)];
      week[nurse][day] = shift;
      worked[nurse]++;
    }
  }
  return week;
}

/** A valid random week. Dead ends are rare, so retrying is enough. */
export function makeRoster(): Week[] {
  for (;;) {
    const week = attempt();
    if (week) return week;
  }
}

export function renderRoster(week: Week[]): string {
  const head = `<span></span>${DAYS.map((d) => `<span>${d}</span>`).join('')}`;
  const rows = week.map(
    (shifts, i) =>
      `<span class="n">Nurse ${i + 1}</span>${shifts
        .map((s) => `<span class="c ${s ?? ''}">${s ?? ''}</span>`)
        .join('')}`,
  );
  return head + rows.join('');
}
