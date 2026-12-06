export const MAX_TIMER_IDS = 30;

export const parseTimerIds = (param: string | undefined): string[] => {
  if (!param) return [];
  const ids = param
    .split(",")
    .map(id => id.trim())
    .filter(Boolean);
  return [...new Set(ids)].slice(0, MAX_TIMER_IDS);
};

export const appendTimerId = (
  param: string | undefined,
  newId: string
): string => {
  const ids = parseTimerIds(param);
  if (!ids.includes(newId)) ids.push(newId);
  return ids.join(",");
};
