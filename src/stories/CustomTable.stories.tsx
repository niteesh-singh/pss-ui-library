import type { Meta, StoryObj } from '@storybook/react';
import { CustomTable, ColumnDef } from '../components/table/CustomTable';
import { Chip, Button, IconButton } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';

/**
 * CustomTable is a feature-rich data table component with sorting, pagination, search, and selection.
 * Perfect for displaying large datasets with interactive features.
 * 
 * ## Features
 * - Column sorting (ascending/descending)
 * - Global search across all columns
 * - Pagination with customizable rows per page
 * - Row selection with checkboxes
 * - Custom cell rendering
 * - Sticky header support
 * - Responsive design
 * - Server-side mode support
 * 
 * ## Usage
 * ```tsx
 * import { CustomTable, type ColumnDef } from 'pss-ui-library';
 * 
 * const columns: ColumnDef[] = [
 *   { id: 'name', label: 'Name', sortable: true },
 *   { id: 'email', label: 'Email', sortable: true },
 * ];
 * 
 * <CustomTable
 *   data={data}
 *   columns={columns}
 *   enableSearch
 *   enablePagination
 *   enableSorting
 * />
 * ```
 */
const meta = {
  title: 'Components/CustomTable',
  component: CustomTable,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A powerful data table component with sorting, filtering, pagination, and row selection. Supports both client-side and server-side data handling.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    enableSelection: {
      control: 'boolean',
      description: 'Enable row selection with checkboxes',
    },
    enablePagination: {
      control: 'boolean',
      description: 'Enable pagination controls',
    },
    enableSorting: {
      control: 'boolean',
      description: 'Enable column sorting',
    },
    enableSearch: {
      control: 'boolean',
      description: 'Enable search functionality',
    },
    size: {
      control: 'select',
      options: ['small', 'medium'],
      description: 'Table size',
    },
    stickyHeader: {
      control: 'boolean',
      description: 'Make header sticky on scroll',
    },
  },
} satisfies Meta<typeof CustomTable>;

export default meta;
type Story = StoryObj<typeof meta>;

// Sample data
interface User {
  id: number;
  name: string;
  email: string;
  age: number;
  status: 'active' | 'inactive' | 'pending';
  role: string;
}

const sampleUsers: User[] = [
  { id: 1, name: 'John Doe', email: 'john@example.com', age: 30, status: 'active', role: 'Admin' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', age: 25, status: 'active', role: 'User' },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com', age: 35, status: 'inactive', role: 'User' },
  { id: 4, name: 'Alice Williams', email: 'alice@example.com', age: 28, status: 'active', role: 'Manager' },
  { id: 5, name: 'Charlie Brown', email: 'charlie@example.com', age: 32, status: 'pending', role: 'User' },
  { id: 6, name: 'Diana Prince', email: 'diana@example.com', age: 29, status: 'active', role: 'Admin' },
  { id: 7, name: 'Ethan Hunt', email: 'ethan@example.com', age: 40, status: 'active', role: 'Manager' },
  { id: 8, name: 'Fiona Green', email: 'fiona@example.com', age: 27, status: 'inactive', role: 'User' },
  { id: 9, name: 'George Miller', email: 'george@example.com', age: 33, status: 'active', role: 'User' },
  { id: 10, name: 'Hannah White', email: 'hannah@example.com', age: 31, status: 'pending', role: 'Manager' },
  { id: 11, name: 'Ian Black', email: 'ian@example.com', age: 26, status: 'active', role: 'User' },
  { id: 12, name: 'Julia Roberts', email: 'julia@example.com', age: 34, status: 'active', role: 'Admin' },
];

const basicColumns: ColumnDef<Record<string, any>>[] = [
  { id: 'id', label: 'ID', numeric: true, width: 80 },
  { id: 'name', label: 'Name', sortable: true },
  { id: 'email', label: 'Email', sortable: true },
  { id: 'age', label: 'Age', numeric: true, sortable: true, width: 100 },
  { id: 'role', label: 'Role', sortable: true },
  { id: 'status', label: 'Status', sortable: true },
];
  
const columnsWithCustomRender: ColumnDef<Record<string, any>>[] = [
  { id: 'id', label: 'ID', numeric: true, width: 80 },
  { id: 'name', label: 'Name', sortable: true },
  { id: 'email', label: 'Email', sortable: true },
  { id: 'age', label: 'Age', numeric: true, sortable: true, width: 100 },
  { id: 'role', label: 'Role', sortable: true },
  { 
    id: 'status', 
    label: 'Status', 
    sortable: true,
    render: (value) => (
      <Chip 
        label={value} 
        color={value === 'active' ? 'success' : value === 'inactive' ? 'error' : 'warning'}
        size="small"
      />
    )
  },
];

const columnsWithActions: ColumnDef<Record<string, any>>[] = [
  { id: 'name', label: 'Name', sortable: true },
  { id: 'email', label: 'Email', sortable: true },
  { 
    id: 'status', 
    label: 'Status', 
    sortable: true,
    render: (value) => (
      <Chip 
        label={value} 
        color={value === 'active' ? 'success' : value === 'inactive' ? 'error' : 'warning'}
        size="small"
      />
    )
  },
  { 
    id: 'actions', 
    label: 'Actions', 
    sortable: false,
    align: 'center',
    width: 120,
    render: (_, row) => (
      <>
        <IconButton size="small" color="primary" onClick={() => console.log('Edit', row)}>
          <EditIcon fontSize="small" />
        </IconButton>
        <IconButton size="small" color="error" onClick={() => console.log('Delete', row)}>
          <DeleteIcon fontSize="small" />
        </IconButton>
      </>
    )
  },
];

export const Default: Story = {
  args: {
    data: sampleUsers,
    columns: basicColumns,
    title: 'Users',
  },
};

export const WithPagination: Story = {
  args: {
    data: sampleUsers,
    columns: basicColumns,
    title: 'Users',
    enablePagination: true,
    defaultRowsPerPage: 5,
    rowsPerPageOptions: [5, 10, 25],
  },
};

export const WithSearch: Story = {
  args: {
    data: sampleUsers,
    columns: basicColumns,
    title: 'Users',
    enableSearch: true,
    enablePagination: true,
    defaultRowsPerPage: 5,
  },
};

export const WithSelection: Story = {
  args: {
    data: sampleUsers,
    columns: basicColumns,
    title: 'Users',
    enableSelection: true,
    enablePagination: true,
    defaultRowsPerPage: 5,
    onSelectionChange: (selectedIds) => console.log('Selected IDs:', selectedIds),
  },
};

export const WithSorting: Story = {
  args: {
    data: sampleUsers,
    columns: basicColumns,
    title: 'Users',
    enableSorting: true,
    enablePagination: true,
    defaultRowsPerPage: 5,
  },
};

export const WithCustomRender: Story = {
  args: {
    data: sampleUsers,
    columns: columnsWithCustomRender,
    title: 'Users',
    enableSearch: true,
    enablePagination: true,
    defaultRowsPerPage: 5,
  },
};

export const WithActions: Story = {
  args: {
    data: sampleUsers,
    columns: columnsWithActions,
    title: 'Users',
    enableSelection: true,
    enableSearch: true,
    enablePagination: true,
    defaultRowsPerPage: 5,
  },
};

export const AllFeatures: Story = {
  args: {
    data: sampleUsers,
    columns: columnsWithCustomRender,
    title: 'Users Table',
    enableSelection: true,
    enablePagination: true,
    enableSorting: true,
    enableSearch: true,
    defaultRowsPerPage: 5,
    rowsPerPageOptions: [5, 10, 25],
    toolbarActions: (
      <Button variant="contained" size="medium" sx={{ marginLeft: 2,top: 4 }}>
        Add
      </Button>
    ),
    onSelectionChange: (selectedIds) => console.log('Selected:', selectedIds),
    onRowClick: (row) => console.log('Row clicked:', row),
  },
};

export const SmallSize: Story = {
  args: {
    data: sampleUsers.slice(0, 5),
    columns: basicColumns,
    title: 'Compact Users',
    size: 'small',
    enablePagination: false,
  },
};

export const StickyHeader: Story = {
  args: {
    data: sampleUsers,
    columns: basicColumns,
    title: 'Users with Sticky Header',
    stickyHeader: true,
    enablePagination: true,
    defaultRowsPerPage: 10,
  },
};

export const EmptyState: Story = {
  args: {
    data: [],
    columns: basicColumns,
    title: 'No Users',
    enableSearch: true,
    emptyMessage: 'No users found. Please add some users to get started.',
  },
};

export const Loading: Story = {
  args: {
    data: [],
    columns: basicColumns,
    title: 'Loading Users',
    loading: true,
  },
};
