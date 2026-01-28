import * as React from 'react';
import { alpha } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TablePagination from '@mui/material/TablePagination';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import Checkbox from '@mui/material/Checkbox';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import SearchIcon from '@mui/icons-material/Search';
import CircularProgress from '@mui/material/CircularProgress';
import { visuallyHidden } from '@mui/utils';

// Type definitions for better type safety
export type Order = 'asc' | 'desc';

export interface ColumnDef<T = any> {
  id: string;
  label: string;
  numeric?: boolean;
  disablePadding?: boolean;
  sortable?: boolean;
  align?: 'left' | 'right' | 'center';
  width?: string | number;
  render?: (value: any, row: T) => React.ReactNode;
}

export interface PaginationConfig {
  page: number;
  rowsPerPage: number;
  totalCount: number;
}

export interface SortConfig {
  order: Order;
  orderBy: string;
}

export interface ServerSideConfig {
  enabled: boolean;
  onPageChange?: (page: number, rowsPerPage: number) => void;
  onSortChange?: (orderBy: string, order: Order) => void;
  onSearchChange?: (searchTerm: string) => void;
  loading?: boolean;
}

export interface CustomTableProps<T = any> {
  // Data
  data: T[];
  columns: ColumnDef<T>[];
  
  // Identification
  rowIdField?: string; // Field to use as unique row identifier (default: 'id')
  
  // Features
  enableSelection?: boolean;
  enablePagination?: boolean;
  enableSorting?: boolean;
  enableSearch?: boolean;
  
  // Pagination Config
  defaultRowsPerPage?: number;
  rowsPerPageOptions?: number[];
  
  // Server-side features
  serverSide?: ServerSideConfig;
  
  // Pagination control (for controlled mode)
  page?: number;
  rowsPerPage?: number;
  totalCount?: number;
  
  // Sort control (for controlled mode)
  sortOrder?: Order;
  sortBy?: string;
  
  // Search control (for controlled mode)
  searchTerm?: string;
  
  // Styling
  title?: string;
  minWidth?: number | string;
  size?: 'small' | 'medium';
  stickyHeader?: boolean;
  
  // Callbacks
  onSelectionChange?: (selectedIds: (string | number)[]) => void;
  onRowClick?: (row: T, event: React.MouseEvent<unknown>) => void;
  onPageChange?: (page: number) => void;
  onRowsPerPageChange?: (rowsPerPage: number) => void;
  onSortChange?: (orderBy: string, order: Order) => void;
  onSearchChange?: (searchTerm: string) => void;
  
  // Custom toolbar
  toolbarActions?: React.ReactNode;
  
  // Empty state
  emptyMessage?: string;
  
  // Loading state
  loading?: boolean;
}

// Utility functions
function descendingComparator<T>(a: T, b: T, orderBy: keyof T) {
  const aVal = a[orderBy];
  const bVal = b[orderBy];
  
  if (bVal < aVal) return -1;
  if (bVal > aVal) return 1;
  return 0;
}

function getComparator<T>(order: Order, orderBy: keyof T) {
  return order === 'desc'
    ? (a: T, b: T) => descendingComparator(a, b, orderBy)
    : (a: T, b: T) => -descendingComparator(a, b, orderBy);
}

// Table Head Component
interface EnhancedTableHeadProps<T> {
  columns: ColumnDef<T>[];
  enableSelection: boolean;
  enableSorting: boolean;
  numSelected: number;
  onRequestSort: (property: string) => void;
  onSelectAllClick: (event: React.ChangeEvent<HTMLInputElement>) => void;
  order: Order;
  orderBy: string;
  rowCount: number;
}

function EnhancedTableHead<T>(props: EnhancedTableHeadProps<T>) {
  const {
    columns,
    enableSelection,
    enableSorting,
    onSelectAllClick,
    order,
    orderBy,
    numSelected,
    rowCount,
    onRequestSort,
  } = props;

  const createSortHandler = (property: string) => () => {
    onRequestSort(property);
  };

  return (
    <TableHead>
      <TableRow>
        {enableSelection && (
          <TableCell padding="checkbox">
            <Checkbox
              color="primary"
              indeterminate={numSelected > 0 && numSelected < rowCount}
              checked={rowCount > 0 && numSelected === rowCount}
              onChange={onSelectAllClick}
              inputProps={{
                'aria-label': 'select all rows',
              }}
            />
          </TableCell>
        )}
        {columns.map((column) => (
          <TableCell
            key={column.id}
            align={column.align || (column.numeric ? 'right' : 'left')}
            padding={column.disablePadding ? 'none' : 'normal'}
            sortDirection={orderBy === column.id ? order : false}
            style={{ width: column.width }}
          >
            {enableSorting && column.sortable !== false ? (
              <TableSortLabel
                active={orderBy === column.id}
                direction={orderBy === column.id ? order : 'asc'}
                onClick={createSortHandler(column.id)}
              >
                {column.label}
                {orderBy === column.id ? (
                  <Box component="span" sx={visuallyHidden}>
                    {order === 'desc' ? 'sorted descending' : 'sorted ascending'}
                  </Box>
                ) : null}
              </TableSortLabel>
            ) : (
              column.label
            )}
          </TableCell>
        ))}
      </TableRow>
    </TableHead>
  );
}

// Toolbar Component
interface EnhancedTableToolbarProps {
  numSelected: number;
  title?: string;
  enableSearch: boolean;
  searchTerm: string;
  onSearchChange: (value: string) => void;
  toolbarActions?: React.ReactNode;
}

function EnhancedTableToolbar(props: EnhancedTableToolbarProps) {
  const { numSelected, title, enableSearch, searchTerm, onSearchChange, toolbarActions } = props;

  return (
    <Toolbar
      sx={[
        {
          pl: { sm: 2 },
          pr: { xs: 1, sm: 1 },
          minHeight: { sm: 64 },
        },
        numSelected > 0 && {
          bgcolor: (theme) =>
            alpha(theme.palette.primary.main, theme.palette.action.activatedOpacity),
        },
      ]}
    >
      {numSelected > 0 ? (
        <Typography
          sx={{ flex: '1 1 100%' }}
          color="inherit"
          variant="subtitle1"
          component="div"
        >
          {numSelected} selected
        </Typography>
      ) : (
        <Box sx={{ flex: '1 1 100%', display: 'flex', alignItems: 'center', gap: 2 }}>
          {title && (
            <Typography variant="h6" id="tableTitle" component="div">
              {title}
            </Typography>
          )}
          {enableSearch && (
            <TextField
              size="small"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
              }}
              sx={{ minWidth: 250 }}
            />
          )}
        </Box>
      )}
      {toolbarActions && <Box>{toolbarActions}</Box>}
    </Toolbar>
  );
}

// Main Table Component
export const CustomTable = <T extends Record<string, any>>(props: CustomTableProps<T>) => {
  const {
    data,
    columns,
    rowIdField = 'id',
    enableSelection = false,
    enablePagination = true,
    enableSorting = true,
    enableSearch = false,
    defaultRowsPerPage = 10,
    rowsPerPageOptions = [5, 10, 25, 50],
    serverSide,
    page: controlledPage,
    rowsPerPage: controlledRowsPerPage,
    totalCount: controlledTotalCount,
    sortOrder: controlledSortOrder,
    sortBy: controlledSortBy,
    searchTerm: controlledSearchTerm,
    title,
    minWidth = 750,
    size = 'medium',
    stickyHeader = false,
    onSelectionChange,
    onRowClick,
    onPageChange,
    onRowsPerPageChange,
    onSortChange,
    onSearchChange,
    toolbarActions,
    emptyMessage = 'No data available',
    loading = false,
  } = props;

  // Internal state
  const [internalPage, setInternalPage] = React.useState(0);
  const [internalRowsPerPage, setInternalRowsPerPage] = React.useState(defaultRowsPerPage);
  const [internalOrder, setInternalOrder] = React.useState<Order>('asc');
  const [internalOrderBy, setInternalOrderBy] = React.useState<string>(columns[0]?.id || '');
  const [internalSearchTerm, setInternalSearchTerm] = React.useState('');
  const [selected, setSelected] = React.useState<(string | number)[]>([]);

  // Use controlled or internal state
  const page = controlledPage !== undefined ? controlledPage : internalPage;
  const rowsPerPage = controlledRowsPerPage !== undefined ? controlledRowsPerPage : internalRowsPerPage;
  const order = controlledSortOrder !== undefined ? controlledSortOrder : internalOrder;
  const orderBy = controlledSortBy !== undefined ? controlledSortBy : internalOrderBy;
  const searchTerm = controlledSearchTerm !== undefined ? controlledSearchTerm : internalSearchTerm;

  const isServerSide = serverSide?.enabled || false;

  // Client-side filtering and sorting
  const filteredAndSortedData = React.useMemo(() => {
    if (isServerSide) {
      return data;
    }

    let processedData = [...data];

    // Search/filter
    if (enableSearch && searchTerm) {
      processedData = processedData.filter((row) =>
        columns.some((column) => {
          const value = row[column.id];
          return value?.toString().toLowerCase().includes(searchTerm.toLowerCase());
        })
      );
    }

    // Sort
    if (enableSorting && orderBy) {
      processedData.sort(getComparator(order, orderBy as keyof T));
    }

    return processedData;
  }, [data, enableSearch, searchTerm, enableSorting, order, orderBy, columns, isServerSide]);

  const totalCount = controlledTotalCount !== undefined 
    ? controlledTotalCount 
    : filteredAndSortedData.length;

  // Paginated data for client-side
  const paginatedData = React.useMemo(() => {
    if (isServerSide || !enablePagination) {
      return filteredAndSortedData;
    }
    return filteredAndSortedData.slice(
      page * rowsPerPage,
      page * rowsPerPage + rowsPerPage
    );
  }, [filteredAndSortedData, page, rowsPerPage, isServerSide, enablePagination]);

  const displayData = enablePagination ? paginatedData : filteredAndSortedData;

  // Handlers
  const handleRequestSort = (property: string) => {
    const isAsc = orderBy === property && order === 'asc';
    const newOrder = isAsc ? 'desc' : 'asc';

    if (isServerSide && serverSide?.onSortChange) {
      serverSide.onSortChange(property, newOrder);
    } else {
      setInternalOrder(newOrder);
      setInternalOrderBy(property);
    }

    onSortChange?.(property, newOrder);
  };

  const handleSelectAllClick = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.checked) {
      const newSelected = displayData.map((row) => row[rowIdField]);
      setSelected(newSelected);
      onSelectionChange?.(newSelected);
      return;
    }
    setSelected([]);
    onSelectionChange?.([]);
  };

  const handleRowClick = (row: T, event: React.MouseEvent<unknown>) => {
    if (!enableSelection && !onRowClick) return;

    if (enableSelection) {
      const id = row[rowIdField];
      const selectedIndex = selected.indexOf(id);
      let newSelected: (string | number)[] = [];

      if (selectedIndex === -1) {
        newSelected = [...selected, id];
      } else {
        newSelected = selected.filter((item) => item !== id);
      }

      setSelected(newSelected);
      onSelectionChange?.(newSelected);
    }

    onRowClick?.(row, event);
  };

  const handleChangePage = (event: unknown, newPage: number) => {
    if (isServerSide && serverSide?.onPageChange) {
      serverSide.onPageChange(newPage, rowsPerPage);
    } else {
      setInternalPage(newPage);
    }
    onPageChange?.(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newRowsPerPage = parseInt(event.target.value, 10);
    
    if (isServerSide && serverSide?.onPageChange) {
      serverSide.onPageChange(0, newRowsPerPage);
    } else {
      setInternalRowsPerPage(newRowsPerPage);
      setInternalPage(0);
    }
    
    onRowsPerPageChange?.(newRowsPerPage);
  };

  const handleSearchChange = (value: string) => {
    if (isServerSide && serverSide?.onSearchChange) {
      serverSide.onSearchChange(value);
    } else {
      setInternalSearchTerm(value);
      setInternalPage(0); // Reset to first page on search
    }
    onSearchChange?.(value);
  };

  // Calculate empty rows for consistent height
  const emptyRows = enablePagination && !isServerSide
    ? Math.max(0, (1 + page) * rowsPerPage - filteredAndSortedData.length)
    : 0;

  const isRowSelected = (id: string | number) => selected.indexOf(id) !== -1;

  return (
    <Box sx={{ width: '100%' }}>
      <Paper sx={{ width: '100%', mb: 2 }}>
        {(title || enableSearch || toolbarActions) && (
          <EnhancedTableToolbar
            numSelected={selected.length}
            title={title}
            enableSearch={enableSearch}
            searchTerm={searchTerm}
            onSearchChange={handleSearchChange}
            toolbarActions={toolbarActions}
          />
        )}
        <TableContainer>
          <Table
            sx={{ minWidth }}
            aria-labelledby="tableTitle"
            size={size}
            stickyHeader={stickyHeader}
          >
            <EnhancedTableHead
              columns={columns}
              enableSelection={enableSelection}
              enableSorting={enableSorting}
              numSelected={selected.length}
              order={order}
              orderBy={orderBy}
              onSelectAllClick={handleSelectAllClick}
              onRequestSort={handleRequestSort}
              rowCount={displayData.length}
            />
            <TableBody>
              {loading || serverSide?.loading ? (
                <TableRow>
                  <TableCell 
                    colSpan={columns.length + (enableSelection ? 1 : 0)} 
                    align="center"
                    sx={{ py: 8 }}
                  >
                    <CircularProgress />
                  </TableCell>
                </TableRow>
              ) : displayData.length === 0 ? (
                <TableRow>
                  <TableCell 
                    colSpan={columns.length + (enableSelection ? 1 : 0)} 
                    align="center"
                    sx={{ py: 8 }}
                  >
                    <Typography variant="body2" color="text.secondary">
                      {emptyMessage}
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                displayData.map((row, index) => {
                  const id = row[rowIdField];
                  const isItemSelected = isRowSelected(id);
                  const labelId = `enhanced-table-checkbox-${index}`;

                  return (
                    <TableRow
                      hover
                      onClick={(event) => handleRowClick(row, event)}
                      role={enableSelection ? 'checkbox' : undefined}
                      aria-checked={enableSelection ? isItemSelected : undefined}
                      tabIndex={-1}
                      key={id}
                      selected={isItemSelected}
                      sx={{ cursor: enableSelection || onRowClick ? 'pointer' : 'default' }}
                    >
                      {enableSelection && (
                        <TableCell padding="checkbox">
                          <Checkbox
                            color="primary"
                            checked={isItemSelected}
                            inputProps={{
                              'aria-labelledby': labelId,
                            }}
                          />
                        </TableCell>
                      )}
                      {columns.map((column, colIndex) => {
                        const value = row[column.id];
                        const cellContent = column.render ? column.render(value, row) : value;

                        return (
                          <TableCell
                            key={column.id}
                            align={column.align || (column.numeric ? 'right' : 'left')}
                            padding={column.disablePadding ? 'none' : 'normal'}
                            component={colIndex === 0 && !enableSelection ? 'th' : 'td'}
                            id={colIndex === 0 ? labelId : undefined}
                            scope={colIndex === 0 && !enableSelection ? 'row' : undefined}
                          >
                            {cellContent}
                          </TableCell>
                        );
                      })}
                    </TableRow>
                  );
                })
              )}
              {emptyRows > 0 && (
                <TableRow style={{ height: (size === 'small' ? 33 : 53) * emptyRows }}>
                  <TableCell colSpan={columns.length + (enableSelection ? 1 : 0)} />
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
        {enablePagination && (
          <TablePagination
            rowsPerPageOptions={rowsPerPageOptions}
            component="div"
            count={totalCount}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        )}
      </Paper>
    </Box>
  );
};

CustomTable.displayName = 'CustomTable';
