import { act, renderHook } from "@testing-library/react";
import { useTable } from "../../components/Table";
import type { ColumnType, RowType, UseTableOptionsType } from "../../components/Table";

type Farm = { name: string; apr: number };
type Options = UseTableOptionsType<Farm>;

const columns: ColumnType<Farm>[] = [
  { name: "name", label: "Farm" },
  { name: "apr", sort: (a, b) => a.original.apr - b.original.apr },
];
const farms: Farm[] = [
  { name: "Cake", apr: 5 },
  { name: "Plant", apr: 30 },
  { name: "bnb", apr: 12 },
];
// 25 rows, stored from the highest to the lowest apr
const manyFarms = Array.from({ length: 25 }, (_, index) => ({ name: `Farm ${index}`, apr: 25 - index }));

const names = (rows: RowType<Farm>[]) => rows.map((row) => row.original.name);
const aprs = (rows: RowType<Farm>[]) => rows.map((row) => row.original.apr);
const setup = (data: Farm[] = farms, options?: Options) =>
  renderHook((props: { data: Farm[]; options?: Options }) => useTable(columns, props.data, props.options), {
    initialProps: { data, options },
  });

describe("useTable", () => {
  it("sorts the initial column in descending order", () => {
    const { result } = setup(farms, { sortColumn: "apr" });

    expect(aprs(result.current.rows)).toEqual([30, 12, 5]);
    expect(result.current.headers.map(({ sorted }) => sorted.on)).toEqual([false, true]);
  });

  it("sorts ascending first, then toggles", () => {
    const { result } = setup();

    act(() => result.current.toggleSort("name"));
    expect(names(result.current.rows)).toEqual(["bnb", "Cake", "Plant"]);
    act(() => result.current.toggleSort("name"));
    expect(names(result.current.rows)).toEqual(["Plant", "Cake", "bnb"]);
    act(() => result.current.toggleSort("apr", false));
    expect(aprs(result.current.rows)).toEqual([30, 12, 5]);
  });

  it("keeps the original rows in the order of the data", () => {
    const { result } = setup(farms, { sortColumn: "apr" });

    expect(names(result.current.originalRows)).toEqual(["Cake", "Plant", "bnb"]);
  });

  it("sorts every page, not only the visible one", () => {
    const { result } = setup(manyFarms, { pagination: true });

    act(() => result.current.toggleSort("apr"));
    expect(aprs(result.current.rows)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    act(() => result.current.pagination.nextPage());
    expect(aprs(result.current.rows)).toEqual([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]);
  });

  it("stays on the current page when the data is refreshed", () => {
    const { result, rerender } = setup(manyFarms, { pagination: true });

    act(() => result.current.pagination.nextPage());
    rerender({ data: [...manyFarms], options: { pagination: true } });
    expect(result.current.pagination.page).toBe(2);
    expect(result.current.rows).toHaveLength(10);
  });

  it("knows where the pages end", () => {
    const { result } = setup(manyFarms, { pagination: true });
    const next = () => act(() => result.current.pagination.nextPage());

    next();
    next();
    expect(result.current.pagination).toMatchObject({ page: 3, canNext: false, canPrev: true });
    next();
    expect(result.current.pagination.page).toBe(3);
    expect(setup(farms, { pagination: true }).result.current.pagination.canNext).toBe(false);
  });

  it("applies the filter option without rendering in a loop", () => {
    let renders = 0;
    const { result } = renderHook(() => {
      renders += 1;
      if (renders > 20) throw new Error("Rendered in a loop");
      return useTable(columns, farms, { filter: (rows) => rows.filter((row) => row.original.apr > 10) });
    });

    expect(names(result.current.rows)).toEqual(["Plant", "bnb"]);
  });

  it("can turn a dispatched filter off", () => {
    const { result } = setup();

    act(() => result.current.dispatch({ type: "GLOBAL_FILTER", filter: (rows) => rows.slice(0, 1) }));
    expect(result.current.rows).toHaveLength(1);
    act(() => result.current.dispatch({ type: "GLOBAL_FILTER_OFF" }));
    expect(result.current.rows).toHaveLength(3);
  });

  it("searches numbers and keeps the sort", () => {
    const { result } = setup(farms, { sortColumn: "apr" });

    act(() => result.current.setSearchString("5"));
    expect(names(result.current.rows)).toEqual(["Cake"]);
    act(() => result.current.setSearchString(""));
    expect(aprs(result.current.rows)).toEqual([30, 12, 5]);
  });

  it("selects the visible rows, also when another page is already selected", () => {
    const { result } = setup(manyFarms, { pagination: true });

    act(() => result.current.toggleAll());
    expect(result.current.selectedRows).toHaveLength(10);
    expect(result.current.toggleAllState).toBe(true);
    act(() => result.current.pagination.nextPage());
    expect(result.current.toggleAllState).toBe(false);
    act(() => result.current.toggleAll());
    expect(result.current.selectedRows).toHaveLength(20);
    act(() => result.current.selectRow(result.current.rows[0].id));
    expect(result.current.selectedRows).toHaveLength(19);
  });

  it("rejects unknown columns", () => {
    const { result } = setup();

    jest.spyOn(console, "error").mockImplementation(() => {});
    expect(() => act(() => result.current.toggleSort("nope"))).toThrow("Invalid column, nope not found");
    jest.restoreAllMocks();
  });
});
