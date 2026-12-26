import type { ReactNode } from "react";
import { useCallback, useEffect, useMemo, useReducer } from "react";

import type {
  ColumnStateType,
  ColumnType,
  DataType,
  HeaderRenderType,
  HeaderType,
  RowType,
  TableAction,
  UseTableOptionsType,
  UseTableReturnType,
} from "./types";
import { byTextAscending, byTextDescending } from "./utils";

const ROWS_PER_PAGE = 10;

type RowsFilter<T extends DataType> = (rows: RowType<T>[]) => RowType<T>[];

/** Only what the user changes is stored. The visible rows, pages and selection are worked out from it. */
interface StoredState<T extends DataType> {
  originalRows: RowType<T>[];
  sortColumn?: string;
  isAscending: boolean;
  filter?: RowsFilter<T>;
  searchString: string;
  page: number;
}

interface TableConfig<T extends DataType> {
  columns: ColumnType<T>[];
  filter?: RowsFilter<T>;
  isPaginated: boolean;
}

const toText = (value: unknown): string => String(value ?? "");

const sortRows = <T extends DataType>(
  rows: RowType<T>[],
  { name, sort }: ColumnType<T>,
  isAscending: boolean,
): RowType<T>[] => {
  if (sort) {
    const sortedRows = [...rows].sort(sort);
    return isAscending ? sortedRows : sortedRows.reverse();
  }

  const byText = isAscending ? byTextAscending : byTextDescending;
  return [...rows].sort(byText((row) => toText(row.original[name])));
};

/** Filters, searches and sorts all the rows, then cuts out the current page. */
const getView = <T extends DataType>(state: StoredState<T>, { columns, filter, isPaginated }: TableConfig<T>) => {
  const activeFilter = filter ?? state.filter;
  let rows = activeFilter ? activeFilter(state.originalRows) : state.originalRows;

  if (state.searchString) {
    rows = rows.filter((row) => row.cells.some((cell) => toText(cell.value).includes(state.searchString)));
  }

  const column = columns.find(({ name }) => name === state.sortColumn);
  if (column) {
    rows = sortRows(rows, column, state.isAscending);
  }

  if (!isPaginated) {
    return { rows, page: 1, canNext: false, canPrev: false };
  }

  // The data or the filter can leave fewer pages than there were
  const lastPage = Math.max(1, Math.ceil(rows.length / ROWS_PER_PAGE));
  const page = Math.min(state.page, lastPage);

  return {
    rows: rows.slice((page - 1) * ROWS_PER_PAGE, page * ROWS_PER_PAGE),
    page,
    canNext: page < lastPage,
    canPrev: page > 1,
  };
};

const areAllSelected = <T extends DataType>(rows: RowType<T>[]): boolean =>
  rows.length > 0 && rows.every((row) => row.selected);

const tableReducer = <T extends DataType>(
  state: StoredState<T>,
  action: TableAction<T>,
  config: TableConfig<T>,
): StoredState<T> => {
  switch (action.type) {
    case "SET_ROWS":
      return state.originalRows === action.data ? state : { ...state, originalRows: action.data };
    case "NEXT_PAGE": {
      const { page, canNext } = getView(state, config);
      return { ...state, page: canNext ? page + 1 : page };
    }
    case "PREV_PAGE": {
      const { page, canPrev } = getView(state, config);
      return { ...state, page: canPrev ? page - 1 : page };
    }
    case "TOGGLE_SORT": {
      const { columnName, isAscOverride } = action;
      if (!config.columns.some(({ name }) => name === columnName)) {
        throw new Error(`Invalid column, ${columnName} not found`);
      }
      // Only one column is sorted at a time, and a newly picked one starts ascending
      const isAscending = state.sortColumn === columnName && state.isAscending;
      return { ...state, sortColumn: columnName, isAscending: isAscOverride ?? !isAscending };
    }
    case "GLOBAL_FILTER":
      return { ...state, filter: action.filter };
    case "GLOBAL_FILTER_OFF":
      return { ...state, filter: undefined };
    case "SEARCH_STRING":
      return { ...state, searchString: action.searchString };
    case "SELECT_ROW":
      return {
        ...state,
        originalRows: state.originalRows.map((row) =>
          row.id === action.rowId ? { ...row, selected: !row.selected } : row,
        ),
      };
    case "TOGGLE_ALL": {
      const { rows } = getView(state, config);
      const visibleIds = new Set(rows.map((row) => row.id));
      const selected = !areAllSelected(rows);
      return {
        ...state,
        originalRows: state.originalRows.map((row) => (visibleIds.has(row.id) ? { ...row, selected } : row)),
      };
    }
    default:
      throw new Error("Invalid reducer action");
  }
};

export const makeRender = <T extends DataType>(
  // eslint-disable-next-line
  value: any,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  render: (({ value, row }: { value: any; row: T }) => ReactNode) | undefined,
  row: T,
): (() => React.ReactNode) => (render ? () => render({ row, value }) : () => value);

const makeHeaderRender = (label: string, render?: HeaderRenderType) => (render ? () => render({ label }) : () => label);

const createRow = <T extends DataType>(data: T, id: number, columns: ColumnType<T>[]): RowType<T> => {
  // Rows only expose the values that have a column
  const original = Object.fromEntries(
    columns.map(({ name }) => {
      if (!(name in data)) {
        throw new Error(`Invalid row data, ${name} not found`);
      }
      return [name, data[name]];
    }),
  ) as T;

  return {
    id,
    selected: false,
    hidden: false,
    original,
    cells: columns
      .filter(({ hidden }) => !hidden)
      .map(({ name, render }) => ({
        hidden: false,
        field: name,
        value: original[name],
        render: makeRender(original[name], render, original),
      })),
  };
};

export const useTable = <T extends DataType>(
  columns: ColumnType<T>[],
  data: T[],
  options?: UseTableOptionsType<T>,
): UseTableReturnType<T> => {
  const filter = options?.filter;
  const isPaginated = !!options?.pagination;
  const config = useMemo(() => ({ columns, filter, isPaginated }), [columns, filter, isPaginated]);
  const tableData = useMemo(() => data.map((row, index) => createRow(row, index, columns)), [data, columns]);

  const [state, dispatch] = useReducer(
    (current: StoredState<T>, action: TableAction<T>) => tableReducer(current, action, config),
    {
      originalRows: tableData,
      sortColumn: options?.sortColumn,
      isAscending: false,
      searchString: "",
      page: 1,
    },
  );
  const { originalRows, sortColumn, isAscending } = state;

  useEffect(() => {
    dispatch({ type: "SET_ROWS", data: tableData });
  }, [tableData]);

  const { rows, page, canNext, canPrev } = useMemo(() => getView(state, config), [state, config]);
  const selectedRows = useMemo(() => originalRows.filter((row) => row.selected), [originalRows]);

  const headers: HeaderType<T>[] = useMemo(
    () =>
      columns
        .filter((column) => !column.hidden)
        .map((column) => {
          const label = column.label || column.name;
          const on = column.name === sortColumn;
          const header: ColumnStateType<T> = {
            ...column,
            label,
            hidden: false,
            sorted: { on, asc: on && isAscending },
          };
          return { ...header, render: makeHeaderRender(label, column.headerRender) };
        }),
    [columns, sortColumn, isAscending],
  );

  const nextPage = useCallback(() => dispatch({ type: "NEXT_PAGE" }), []);
  const prevPage = useCallback(() => dispatch({ type: "PREV_PAGE" }), []);

  return {
    headers,
    rows,
    originalRows,
    selectedRows,
    dispatch,
    selectRow: (rowId: number) => dispatch({ type: "SELECT_ROW", rowId }),
    toggleAll: () => dispatch({ type: "TOGGLE_ALL" }),
    toggleSort: (columnName: string, isAscOverride?: boolean) =>
      dispatch({ type: "TOGGLE_SORT", columnName, isAscOverride }),
    setSearchString: (searchString: string) => dispatch({ type: "SEARCH_STRING", searchString }),
    pagination: { page, perPage: ROWS_PER_PAGE, canNext, canPrev, nextPage, prevPage },
    toggleAllState: areAllSelected(rows),
  };
};
