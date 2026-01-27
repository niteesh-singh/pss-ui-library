# CustomTable Component

A fully-featured, reusable data table component built with Material-UI, supporting both client-side and server-side pagination, sorting, and search functionality.

## Features

- ✅ **Client-side pagination, sorting, and filtering**
- ✅ **Server-side pagination, sorting, and search**
- ✅ **Row selection with callbacks**
- ✅ **Customizable columns with render functions**
- ✅ **Built-in search box**
- ✅ **Loading states**
- ✅ **Empty state messages**
- ✅ **Fully typed with TypeScript**
- ✅ **Flexible and configurable**

## Installation

```bash
npm install @mui/material @mui/icons-material @emotion/react @emotion/styled
```

## Basic Usage

### Client-Side Table

```tsx
import { CustomTable, ColumnDef } from 'pss-ui-library';

interface User {
  id: number;
  name: string;
  email: string;
  age: number;
}

const columns: ColumnDef<User>[] = [
  { id: 'name', label: 'Name', sortable: true },
  { id: 'email', label: 'Email', sortable: true },
  { id: 'age', label: 'Age', numeric: true, sortable: true },
];

const data: User[] = [
  { id: 1, name: 'John Doe', email: 'john@example.com', age: 30 },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', age: 25 },
  // ... more data
];

function MyComponent() {
  return (
    <CustomTable
      data={data}
      columns={columns}
      title="Users"
      enableSearch
      enablePagination
      enableSorting
    />
  );
}
```

### Server-Side Table

```tsx
import { CustomTable, ColumnDef, Order } from 'pss-ui-library';
import { useState, useEffect } from 'react';

interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
}

function ServerSideTable() {
  const [data, setData] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalCount, setTotalCount] = useState(0);
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState<Order>('asc');
  const [searchTerm, setSearchTerm] = useState('');

  const columns: ColumnDef<Product>[] = [
    { id: 'name', label: 'Product Name', sortable: true },
    { id: 'category', label: 'Category', sortable: true },
    { 
      id: 'price', 
      label: 'Price', 
      numeric: true, 
      sortable: true,
      render: (value) => `$${value.toFixed(2)}`
    },
  ];

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        `/api/products?page=${page}&limit=${rowsPerPage}&sortBy=${sortBy}&order=${sortOrder}&search=${searchTerm}`
      );
      const result = await response.json();
      setData(result.data);
      setTotalCount(result.total);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [page, rowsPerPage, sortBy, sortOrder, searchTerm]);

  const handlePageChange = (newPage: number, newRowsPerPage: number) => {
    setPage(newPage);
    setRowsPerPage(newRowsPerPage);
  };

  const handleSortChange = (orderBy: string, order: Order) => {
    setSortBy(orderBy);
    setSortOrder(order);
  };

  const handleSearchChange = (term: string) => {
    setSearchTerm(term);
    setPage(0); // Reset to first page on search
  };

  return (
    <CustomTable
      data={data}
      columns={columns}
      title="Products"
      enableSearch
      enablePagination
      enableSorting
      page={page}
      rowsPerPage={rowsPerPage}
      totalCount={totalCount}
      sortBy={sortBy}
      sortOrder={sortOrder}
      searchTerm={searchTerm}
      serverSide={{
        enabled: true,
        onPageChange: handlePageChange,
        onSortChange: handleSortChange,
        onSearchChange: handleSearchChange,
        loading: loading,
      }}
    />
  );
}
```

## Props

### CustomTableProps<T>

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `data` | `T[]` | **Required** | Array of data objects to display |
| `columns` | `ColumnDef<T>[]` | **Required** | Column definitions |
| `rowIdField` | `string` | `'id'` | Field to use as unique row identifier |
| `enableSelection` | `boolean` | `false` | Enable row selection with checkboxes |
| `enablePagination` | `boolean` | `true` | Enable pagination |
| `enableSorting` | `boolean` | `true` | Enable column sorting |
| `enableSearch` | `boolean` | `false` | Enable search box |
| `defaultRowsPerPage` | `number` | `10` | Default rows per page |
| `rowsPerPageOptions` | `number[]` | `[5, 10, 25, 50]` | Options for rows per page |
| `serverSide` | `ServerSideConfig` | `undefined` | Server-side configuration |
| `page` | `number` | `undefined` | Controlled page (for server-side) |
| `rowsPerPage` | `number` | `undefined` | Controlled rows per page (for server-side) |
| `totalCount` | `number` | `undefined` | Total count (for server-side) |
| `sortOrder` | `Order` | `undefined` | Controlled sort order (for server-side) |
| `sortBy` | `string` | `undefined` | Controlled sort field (for server-side) |
| `searchTerm` | `string` | `undefined` | Controlled search term (for server-side) |
| `title` | `string` | `undefined` | Table title |
| `minWidth` | `number \| string` | `750` | Minimum table width |
| `size` | `'small' \| 'medium'` | `'medium'` | Table size |
| `stickyHeader` | `boolean` | `false` | Enable sticky header |
| `onSelectionChange` | `(ids: (string \| number)[]) => void` | `undefined` | Selection change callback |
| `onRowClick` | `(row: T, event) => void` | `undefined` | Row click callback |
| `onPageChange` | `(page: number) => void` | `undefined` | Page change callback |
| `onRowsPerPageChange` | `(rowsPerPage: number) => void` | `undefined` | Rows per page change callback |
| `onSortChange` | `(orderBy: string, order: Order) => void` | `undefined` | Sort change callback |
| `onSearchChange` | `(searchTerm: string) => void` | `undefined` | Search change callback |
| `toolbarActions` | `React.ReactNode` | `undefined` | Custom toolbar actions |
| `emptyMessage` | `string` | `'No data available'` | Message when no data |
| `loading` | `boolean` | `false` | Loading state |

### ColumnDef<T>

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `id` | `string` | **Required** | Column identifier (matches data key) |
| `label` | `string` | **Required** | Column header label |
| `numeric` | `boolean` | `false` | Whether column contains numeric data |
| `disablePadding` | `boolean` | `false` | Disable cell padding |
| `sortable` | `boolean` | `true` | Whether column is sortable |
| `align` | `'left' \| 'right' \| 'center'` | Auto | Cell alignment |
| `width` | `string \| number` | `undefined` | Column width |
| `render` | `(value: any, row: T) => React.ReactNode` | `undefined` | Custom cell renderer |

### ServerSideConfig

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| `enabled` | `boolean` | **Yes** | Enable server-side mode |
| `onPageChange` | `(page: number, rowsPerPage: number) => void` | No | Page change handler |
| `onSortChange` | `(orderBy: string, order: Order) => void` | No | Sort change handler |
| `onSearchChange` | `(searchTerm: string) => void` | No | Search change handler |
| `loading` | `boolean` | No | Loading state |

## Advanced Examples

### With Custom Cell Renderers

```tsx
const columns: ColumnDef<User>[] = [
  { 
    id: 'name', 
    label: 'Name',
    render: (value, row) => (
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <Avatar>{value[0]}</Avatar>
        <Typography>{value}</Typography>
      </Box>
    )
  },
  { 
    id: 'status', 
    label: 'Status',
    render: (value) => (
      <Chip 
        label={value} 
        color={value === 'active' ? 'success' : 'default'}
        size="small"
      />
    )
  },
  {
    id: 'actions',
    label: 'Actions',
    sortable: false,
    render: (value, row) => (
      <Box>
        <IconButton onClick={() => handleEdit(row)}>
          <EditIcon />
        </IconButton>
        <IconButton onClick={() => handleDelete(row)}>
          <DeleteIcon />
        </IconButton>
      </Box>
    )
  }
];
```

### With Row Selection

```tsx
function SelectableTable() {
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  return (
    <CustomTable
      data={data}
      columns={columns}
      enableSelection
      onSelectionChange={(ids) => setSelectedIds(ids)}
      toolbarActions={
        selectedIds.length > 0 && (
          <Button onClick={() => handleBulkDelete(selectedIds)}>
            Delete Selected
          </Button>
        )
      }
    />
  );
}
```

### With Custom Toolbar Actions

```tsx
<CustomTable
  data={data}
  columns={columns}
  title="Users"
  toolbarActions={
    <>
      <Button startIcon={<AddIcon />} onClick={handleAdd}>
        Add New
      </Button>
      <IconButton onClick={handleRefresh}>
        <RefreshIcon />
      </IconButton>
      <IconButton onClick={handleExport}>
        <DownloadIcon />
      </IconButton>
    </>
  }
/>
```

### With Debounced Search (Server-Side)

```tsx
import { useState, useEffect, useCallback } from 'react';
import debounce from 'lodash/debounce';

function TableWithDebounce() {
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  const debouncedSetSearch = useCallback(
    debounce((value: string) => {
      setDebouncedSearch(value);
    }, 500),
    []
  );

  useEffect(() => {
    debouncedSetSearch(searchTerm);
  }, [searchTerm, debouncedSetSearch]);

  // Use debouncedSearch in your API call
  useEffect(() => {
    fetchData(debouncedSearch);
  }, [debouncedSearch]);

  return (
    <CustomTable
      data={data}
      columns={columns}
      enableSearch
      searchTerm={searchTerm}
      onSearchChange={setSearchTerm}
      serverSide={{
        enabled: true,
        // ... other server-side config
      }}
    />
  );
}
```

## API Integration Example

### Backend API Structure

Your backend API should support these query parameters for server-side features:

```typescript
// GET /api/data
interface QueryParams {
  page: number;        // Current page (0-indexed)
  limit: number;       // Rows per page
  sortBy: string;      // Column to sort by
  order: 'asc' | 'desc'; // Sort direction
  search: string;      // Search term
}

// Response format
interface ApiResponse<T> {
  data: T[];           // Current page data
  total: number;       // Total count of all records
  page: number;        // Current page
  limit: number;       // Rows per page
}
```

### Complete Server-Side Integration

```tsx
import { CustomTable, ColumnDef, Order } from 'pss-ui-library';
import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';

function DataTable() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalCount, setTotalCount] = useState(0);
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState<Order>('desc');
  const [searchTerm, setSearchTerm] = useState('');

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const { data: response } = await axios.get('/api/data', {
        params: {
          page,
          limit: rowsPerPage,
          sortBy,
          order: sortOrder,
          search: searchTerm,
        },
      });
      
      setData(response.data);
      setTotalCount(response.total);
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  }, [page, rowsPerPage, sortBy, sortOrder, searchTerm]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return (
    <CustomTable
      data={data}
      columns={columns}
      title="Data Table"
      enableSearch
      enablePagination
      enableSorting
      page={page}
      rowsPerPage={rowsPerPage}
      totalCount={totalCount}
      sortBy={sortBy}
      sortOrder={sortOrder}
      searchTerm={searchTerm}
      serverSide={{
        enabled: true,
        loading,
        onPageChange: (newPage, newRowsPerPage) => {
          setPage(newPage);
          setRowsPerPage(newRowsPerPage);
        },
        onSortChange: (orderBy, order) => {
          setSortBy(orderBy);
          setSortOrder(order);
        },
        onSearchChange: (term) => {
          setSearchTerm(term);
          setPage(0);
        },
      }}
    />
  );
}
```

## TypeScript Support

The component is fully typed with TypeScript generics:

```typescript
// Define your data type
interface MyData {
  id: number;
  name: string;
  value: number;
}

// Columns are typed to your data
const columns: ColumnDef<MyData>[] = [
  { id: 'name', label: 'Name' }, // ✅ TypeScript knows 'name' exists
  { id: 'value', label: 'Value' }, // ✅ TypeScript knows 'value' exists
  // { id: 'invalid', label: 'Invalid' }, // ❌ TypeScript error
];

// Component is typed
<CustomTable<MyData>
  data={myData}
  columns={columns}
  onRowClick={(row) => {
    // row is typed as MyData
    console.log(row.name); // ✅ Autocomplete works
  }}
/>
```

## License

MIT
