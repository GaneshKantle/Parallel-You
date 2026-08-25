export type DataSource =
  | "calculated"
  | "api"
  | "historical"
  | "estimate"
  | "placeholder"
  | "unavailable";

export type Sourced<T> = {
  value: T;
  source: DataSource;
  note?: string;
};

export function sourced<T>(
  value: T,
  source: DataSource,
  note?: string,
): Sourced<T> {
  return note ? { value, source, note } : { value, source };
}
