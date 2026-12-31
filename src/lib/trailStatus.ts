/** `from` and `to` are MM-DD in the same year. The trail is still closed on the `to` day. */
type Closure = { from: string; to: string; reason: string };

export type Trail = { name: string; km: number; closed?: Closure };

export function trailStatus(trail: Trail, date: string): string {
  const day = date.slice(5);
  const { closed } = trail;

  if (closed && day >= closed.from && day <= closed.to) {
    return `Closed. ${closed.reason}`;
  }
  return 'Open';
}
