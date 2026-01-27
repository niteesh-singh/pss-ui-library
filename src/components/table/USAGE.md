# CustomTable - Quick Start Guide

## Installation

The CustomTable component is part of the `pss-ui-library` package. Make sure you have the required dependencies installed:

```bash
npm install @mui/material @mui/icons-material @emotion/react @emotion/styled
```

## Import

```tsx
import { CustomTable, ColumnDef, Order } from 'pss-ui-library';
```

## Quick Examples

### 1. Simple Client-Side Table

```tsx
import { CustomTable, ColumnDef } from 'pss-ui-library';

const columns: ColumnDef[] = [
  { id: 'name', label: 'Name' },
  { id: 'email', label: 'Email' },
  { id: 'age', label: 'Age', numeric: true },
];

const data = [
  { id: 1, name: 'John Doe', email: 'john@example.com', age: 30 },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', age: 25 },
];

function MyTable() {
  return (
    <CustomTable 
      data={data} 
      columns={columns} 
    />
  );
}
```

### 2. Table with Search and Pagination

```tsx
<CustomTable
  data={data}
  columns={columns}
  title="Users"
  enableSearch
  enablePagination
  enableSorting
  defaultRowsPerPage={10}
  rowsPerPageOptions={[10, 25, 50, 100]}
/>
```

### 3. Server-Side Table

```tsx
function ServerSideTable() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalCount, setTotalCount] = useState(0);
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState<Order>('asc');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    // Fetch data from API
    fetchData();
  }, [page, rowsPerPage, sortBy, sortOrder, searchTerm]);

  const fetchData = async () => {
    setLoading(true);
    const response = await fetch(
      `/api/data?page=${page}&limit=${rowsPerPage}&sortBy=${sortBy}&order=${sortOrder}&search=${searchTerm}`
    );
    const result = await response.json();
    setData(result.data);
    setTotalCount(result.total);
    setLoading(false);
  };

  return (
    <CustomTable
      data={data}
      columns={columns}
      title="Server-Side Data"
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

### 4. Table with Custom Cell Rendering

```tsx
const columns: ColumnDef[] = [
  { 
    id: 'name', 
    label: 'User',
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
      />
    )
  },
  {
    id: 'actions',
    label: 'Actions',
    sortable: false,
    render: (_, row) => (
      <>
        <IconButton onClick={() => handleEdit(row)}>
          <EditIcon />
        </IconButton>
        <IconButton onClick={() => handleDelete(row)}>
          <DeleteIcon />
        </IconButton>
      </>
    )
  }
];
```

### 5. Table with Row Selection

```tsx
function SelectableTable() {
  const [selectedIds, setSelectedIds] = useState([]);

  return (
    <CustomTable
      data={data}
      columns={columns}
      enableSelection
      onSelectionChange={(ids) => setSelectedIds(ids)}
      toolbarActions={
        selectedIds.length > 0 && (
          <Button onClick={() => handleDelete(selectedIds)}>
            Delete {selectedIds.length} Selected
          </Button>
        )
      }
    />
  );
}
```

## Common Use Cases

### Use Case 1: User Management Table

```tsx
interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  lastLogin: string;
}

const userColumns: ColumnDef<User>[] = [
  { id: 'name', label: 'Name', sortable: true },
  { id: 'email', label: 'Email', sortable: true },
  { 
    id: 'role', 
    label: 'Role',
    render: (value) => (
      <Chip label={value} size="small" />
    )
  },
  { 
    id: 'lastLogin', 
    label: 'Last Login',
    render: (value) => new Date(value).toLocaleDateString()
  },
];

<CustomTable
  data={users}
  columns={userColumns}
  title="User Management"
  enableSearch
  enablePagination
  enableSorting
/>
```

### Use Case 2: Product Inventory with Server-Side Pagination

```tsx
interface Product {
  id: string;
  name: string;
  sku: string;
  price: number;
  stock: number;
  category: string;
}

function ProductInventory() {
  // ... state management for server-side data
  
  const productColumns: ColumnDef<Product>[] = [
    { id: 'sku', label: 'SKU', width: 120 },
    { id: 'name', label: 'Product Name', sortable: true },
    { id: 'category', label: 'Category', sortable: true },
    { 
      id: 'price', 
      label: 'Price', 
      numeric: true,
      sortable: true,
      render: (value) => `$${value.toFixed(2)}`
    },
    { 
      id: 'stock', 
      label: 'Stock', 
      numeric: true,
      sortable: true,
      render: (value) => (
        <Chip 
          label={value}
          color={value > 50 ? 'success' : value > 10 ? 'warning' : 'error'}
        />
      )
    },
  ];

  return (
    <CustomTable
      data={products}
      columns={productColumns}
      title="Product Inventory"
      enableSearch
      enablePagination
      enableSorting
      serverSide={{
        enabled: true,
        onPageChange: handlePageChange,
        onSortChange: handleSortChange,
        onSearchChange: handleSearchChange,
        loading: isLoading,
      }}
      page={page}
      rowsPerPage={rowsPerPage}
      totalCount={totalCount}
    />
  );
}
```

### Use Case 3: Order Management with Actions

```tsx
const orderColumns: ColumnDef[] = [
  { id: 'orderId', label: 'Order ID', width: 120 },
  { id: 'customer', label: 'Customer' },
  { 
    id: 'total', 
    label: 'Total',
    numeric: true,
    render: (value) => `$${value.toFixed(2)}`
  },
  { 
    id: 'status', 
    label: 'Status',
    render: (value) => {
      const colors = {
        pending: 'warning',
        shipped: 'info',
        delivered: 'success',
        cancelled: 'error'
      };
      return <Chip label={value} color={colors[value]} size="small" />;
    }
  },
  {
    id: 'actions',
    label: 'Actions',
    sortable: false,
    align: 'center',
    render: (_, row) => (
      <>
        <IconButton onClick={() => viewOrder(row)}>
          <VisibilityIcon />
        </IconButton>
        <IconButton onClick={() => printOrder(row)}>
          <PrintIcon />
        </IconButton>
      </>
    )
  }
];
```

## Backend API Requirements

For server-side pagination, your API should accept these query parameters:

```typescript
// Query Parameters
{
  page: number;        // Page number (0-indexed)
  limit: number;       // Items per page
  sortBy: string;      // Column to sort by
  order: 'asc' | 'desc'; // Sort direction
  search: string;      // Search term
}

// Response Format
{
  data: Array<T>;      // Current page data
  total: number;       // Total count of all items
  page: number;        // Current page
  limit: number;       // Items per page
}
```

### Example Express.js Backend

```javascript
app.get('/api/users', async (req, res) => {
  const { page = 0, limit = 10, sortBy = 'id', order = 'asc', search = '' } = req.query;
  
  const offset = page * limit;
  
  let query = 'SELECT * FROM users';
  let countQuery = 'SELECT COUNT(*) as total FROM users';
  
  if (search) {
    const searchCondition = ` WHERE name LIKE '%${search}%' OR email LIKE '%${search}%'`;
    query += searchCondition;
    countQuery += searchCondition;
  }
  
  query += ` ORDER BY ${sortBy} ${order} LIMIT ${limit} OFFSET ${offset}`;
  
  const data = await db.query(query);
  const totalResult = await db.query(countQuery);
  
  res.json({
    data: data,
    total: totalResult[0].total,
    page: parseInt(page),
    limit: parseInt(limit)
  });
});
```

## Props Reference

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `data` | `T[]` | Required | Array of data |
| `columns` | `ColumnDef<T>[]` | Required | Column definitions |
| `enableSearch` | `boolean` | `false` | Show search box |
| `enablePagination` | `boolean` | `true` | Show pagination |
| `enableSorting` | `boolean` | `true` | Enable sorting |
| `enableSelection` | `boolean` | `false` | Enable row selection |
| `title` | `string` | - | Table title |
| `serverSide` | `ServerSideConfig` | - | Server-side config |
| `loading` | `boolean` | `false` | Loading state |
| `emptyMessage` | `string` | 'No data available' | Empty state message |

See the [full README](./README.md) for complete documentation.

## Tips and Best Practices

1. **Use TypeScript** - Define your data interfaces for better type safety
2. **Custom Renderers** - Use the `render` function for formatting, chips, icons, etc.
3. **Server-Side for Large Data** - Use server-side mode for datasets > 1000 rows
4. **Debounce Search** - Implement debouncing for server-side search to reduce API calls
5. **Memoize Callbacks** - Use `useCallback` for event handlers to prevent unnecessary re-renders
6. **Row Selection** - Use `enableSelection` for bulk operations
7. **Loading States** - Always show loading indicators for server-side operations
8. **Error Handling** - Implement proper error handling in your fetch functions

## Troubleshooting

### Issue: Table doesn't update after data changes
**Solution**: Make sure you're passing a new array reference, not mutating the existing one.

```tsx
// ❌ Bad
data.push(newItem);

// ✅ Good
setData([...data, newItem]);
```

### Issue: Sorting doesn't work
**Solution**: Ensure columns have unique `id` values and `sortable` is not set to `false`.

### Issue: Search not working in server-side mode
**Solution**: Make sure you've provided `onSearchChange` callback in `serverSide` config.

## More Examples

See [examples.tsx](./examples.tsx) for complete working examples including:
- Basic client-side table
- Server-side pagination
- Table with selection
- Custom cell renderers
- Compact tables
- Full-featured examples
