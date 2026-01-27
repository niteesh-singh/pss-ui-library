import React, { useState, useEffect, useCallback } from 'react';
import { CustomTable, ColumnDef, Order } from './CustomTable';
import { Button, Chip, Avatar, Box, Typography } from '@mui/material';

// Note: Install @mui/icons-material for icon support in your project:
// npm install @mui/icons-material

// ========================
// Example 1: Basic Client-Side Table
// ========================

interface User {
  id: number;
  name: string;
  email: string;
  age: number;
  status: 'active' | 'inactive';
}

export const BasicClientSideTable = () => {
  const columns: ColumnDef<User>[] = [
    { id: 'id', label: 'ID', numeric: true, width: 80 },
    { id: 'name', label: 'Name', sortable: true },
    { id: 'email', label: 'Email', sortable: true },
    { id: 'age', label: 'Age', numeric: true, sortable: true, width: 100 },
    { 
      id: 'status', 
      label: 'Status', 
      sortable: true,
      render: (value) => (
        <Chip 
          label={value} 
          color={value === 'active' ? 'success' : 'default'}
          size="small"
        />
      )
    },
  ];

  const data: User[] = [
    { id: 1, name: 'John Doe', email: 'john@example.com', age: 30, status: 'active' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', age: 25, status: 'active' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', age: 35, status: 'inactive' },
    { id: 4, name: 'Alice Williams', email: 'alice@example.com', age: 28, status: 'active' },
    { id: 5, name: 'Charlie Brown', email: 'charlie@example.com', age: 32, status: 'inactive' },
  ];

  return (
    <CustomTable
      data={data}
      columns={columns}
      title="Users"
      enableSearch
      enablePagination
      enableSorting
      defaultRowsPerPage={5}
    />
  );
};

// ========================
// Example 2: Server-Side Table
// ========================

interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  stock: number;
}

export const ServerSideTable = () => {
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
    { id: 'stock', label: 'Stock', numeric: true, sortable: true },
  ];

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      // Simulating API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // In real app, this would be:
      // const response = await fetch(`/api/products?page=${page}&limit=${rowsPerPage}&sortBy=${sortBy}&order=${sortOrder}&search=${searchTerm}`);
      // const result = await response.json();
      
      // Mock data
      const mockData: Product[] = Array.from({ length: rowsPerPage }, (_, i) => ({
        id: `${page * rowsPerPage + i + 1}`,
        name: `Product ${page * rowsPerPage + i + 1}`,
        price: Math.random() * 100,
        category: ['Electronics', 'Clothing', 'Food', 'Books'][Math.floor(Math.random() * 4)],
        stock: Math.floor(Math.random() * 100),
      }));
      
      setData(mockData);
      setTotalCount(100); // Mock total count
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  }, [page, rowsPerPage, sortBy, sortOrder, searchTerm]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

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
    setPage(0);
  };

  return (
    <CustomTable
      data={data}
      columns={columns}
      title="Products (Server-Side)"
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
};

// ========================
// Example 3: Table with Selection
// ========================

export const TableWithSelection = () => {
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  const columns: ColumnDef<User>[] = [
    { id: 'name', label: 'Name' },
    { id: 'email', label: 'Email' },
    { id: 'age', label: 'Age', numeric: true },
  ];

  const data: User[] = [
    { id: 1, name: 'John Doe', email: 'john@example.com', age: 30, status: 'active' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', age: 25, status: 'active' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', age: 35, status: 'inactive' },
  ];

  const handleBulkDelete = () => {
    console.log('Deleting:', selectedIds);
    alert(`Deleting ${selectedIds.length} items`);
  };

  return (
    <CustomTable
      data={data}
      columns={columns}
      title="Selectable Users"
      enableSelection
      onSelectionChange={(ids) => setSelectedIds(ids as number[])}
      toolbarActions={
        selectedIds.length > 0 && (
          <Button 
            variant="contained" 
            color="error" 
            onClick={handleBulkDelete}
          >
            Delete {selectedIds.length} Selected
          </Button>
        )
      }
    />
  );
};

// ========================
// Example 4: Table with Custom Renderers
// ========================

interface Employee {
  id: number;
  name: string;
  email: string;
  department: string;
  salary: number;
  status: 'active' | 'inactive';
}

export const TableWithCustomRenderers = () => {
  const columns: ColumnDef<Employee>[] = [
    { 
      id: 'name', 
      label: 'Employee',
      render: (value, row) => (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Avatar sx={{ width: 32, height: 32 }}>
            {value[0].toUpperCase()}
          </Avatar>
          <Box>
            <Typography variant="body2" fontWeight="medium">
              {value}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {row.email}
            </Typography>
          </Box>
        </Box>
      )
    },
    { id: 'department', label: 'Department' },
    { 
      id: 'salary', 
      label: 'Salary', 
      numeric: true,
      render: (value) => `$${value.toLocaleString()}`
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
      align: 'center',
      render: (_, row) => (
        <Box>
          <Button size="small" onClick={() => alert(`Edit ${row.name}`)}>
            Edit
          </Button>
          <Button size="small" color="error" onClick={() => alert(`Delete ${row.name}`)}>
            Delete
          </Button>
        </Box>
      )
    }
  ];

  const data: Employee[] = [
    { id: 1, name: 'John Doe', email: 'john@company.com', department: 'Engineering', salary: 85000, status: 'active' },
    { id: 2, name: 'Jane Smith', email: 'jane@company.com', department: 'Marketing', salary: 75000, status: 'active' },
    { id: 3, name: 'Bob Johnson', email: 'bob@company.com', department: 'Sales', salary: 65000, status: 'inactive' },
    { id: 4, name: 'Alice Williams', email: 'alice@company.com', department: 'Engineering', salary: 90000, status: 'active' },
  ];

  return (
    <CustomTable
      data={data}
      columns={columns}
      title="Employees"
      enableSearch
      enablePagination
      enableSorting
      toolbarActions={
        <Button 
          variant="contained"
          onClick={() => alert('Add new employee')}
        >
          Add Employee
        </Button>
      }
    />
  );
};

// ========================
// Example 5: Compact Table Without Pagination
// ========================

export const CompactTable = () => {
  const columns: ColumnDef[] = [
    { id: 'id', label: '#', width: 50 },
    { id: 'task', label: 'Task' },
    { id: 'priority', label: 'Priority', width: 100 },
  ];

  const data = [
    { id: 1, task: 'Review pull requests', priority: 'High' },
    { id: 2, task: 'Update documentation', priority: 'Medium' },
    { id: 3, task: 'Fix bug #123', priority: 'High' },
    { id: 4, task: 'Refactor code', priority: 'Low' },
  ];

  return (
    <CustomTable
      data={data}
      columns={columns}
      title="Today's Tasks"
      enablePagination={false}
      enableSorting={false}
      size="small"
      minWidth={400}
    />
  );
};

// ========================
// Example 6: All Features Combined
// ========================

export const FullFeaturedTable = () => {
  const [data, setData] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalCount, setTotalCount] = useState(0);
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState<Order>('asc');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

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
    { 
      id: 'stock', 
      label: 'Stock', 
      numeric: true, 
      sortable: true,
      render: (value) => (
        <Chip 
          label={value}
          color={value > 50 ? 'success' : value > 20 ? 'warning' : 'error'}
          size="small"
        />
      )
    },
    {
      id: 'actions',
      label: 'Actions',
      sortable: false,
      align: 'center',
      render: () => (
        <>
          <Button size="small">Edit</Button>
          <Button size="small" color="error">Delete</Button>
        </>
      )
    }
  ];

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const mockData: Product[] = Array.from({ length: rowsPerPage }, (_, i) => ({
        id: `${page * rowsPerPage + i + 1}`,
        name: `Product ${page * rowsPerPage + i + 1}`,
        price: Math.random() * 100,
        category: ['Electronics', 'Clothing', 'Food', 'Books'][Math.floor(Math.random() * 4)],
        stock: Math.floor(Math.random() * 100),
      }));
      
      setData(mockData);
      setTotalCount(100);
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
      title="Full Featured Table"
      enableSearch
      enablePagination
      enableSorting
      enableSelection
      page={page}
      rowsPerPage={rowsPerPage}
      totalCount={totalCount}
      sortBy={sortBy}
      sortOrder={sortOrder}
      searchTerm={searchTerm}
      onSelectionChange={(ids) => setSelectedIds(ids as string[])}
      serverSide={{
        enabled: true,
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
        loading,
      }}
      toolbarActions={
        <Box sx={{ display: 'flex', gap: 1 }}>
          {selectedIds.length > 0 && (
            <Button variant="contained" color="error" size="small">
              Delete {selectedIds.length}
            </Button>
          )}
          <Button variant="contained" size="small">
            Add
          </Button>
          <Button size="small" onClick={fetchData}>
            Refresh
          </Button>
        </Box>
      }
      stickyHeader
    />
  );
};
