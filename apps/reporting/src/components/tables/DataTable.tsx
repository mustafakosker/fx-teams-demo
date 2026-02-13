import type { ReactNode } from 'react';
import {
  Table,
  TableHead,
  TableHeaderCell,
  TableBody,
  TableRow,
  TableCell,
} from '@tremor/react';

interface Column {
  key: string;
  label: string;
  align?: 'left' | 'right' | 'center';
  render?: (value: any, row: any) => ReactNode;
}

interface DataTableProps {
  columns: Column[];
  data: any[];
  maxRows?: number;
}

export default function DataTable({
  columns,
  data,
  maxRows = 20,
}: DataTableProps) {
  const rows = data.slice(0, maxRows);

  return (
    <Table className="mt-2">
      <TableHead>
        <TableRow className="border-b border-dark-border">
          {columns.map((col) => (
            <TableHeaderCell
              key={col.key}
              className={`!text-dark-text-secondary !text-xs !font-medium uppercase tracking-wider !bg-transparent !border-dark-border ${
                col.align === 'right'
                  ? 'text-right'
                  : col.align === 'center'
                    ? 'text-center'
                    : 'text-left'
              }`}
            >
              {col.label}
            </TableHeaderCell>
          ))}
        </TableRow>
      </TableHead>

      <TableBody>
        {rows.map((row, rowIndex) => (
          <TableRow
            key={rowIndex}
            className="border-b border-dark-border hover:bg-dark-card-hover transition-colors"
          >
            {columns.map((col) => {
              const value = row[col.key];
              return (
                <TableCell
                  key={col.key}
                  className={`!text-sm !text-dark-text !border-dark-border ${
                    col.align === 'right'
                      ? 'text-right'
                      : col.align === 'center'
                        ? 'text-center'
                        : 'text-left'
                  }`}
                >
                  {col.render ? col.render(value, row) : value}
                </TableCell>
              );
            })}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
