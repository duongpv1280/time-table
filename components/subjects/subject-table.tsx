"use client"

import * as React from "react"
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type ColumnFiltersState,
  type SortingState,
  type VisibilityState,
} from "@tanstack/react-table"
import { ChevronDown, MoreHorizontal } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Subject } from "@/types";
import { type FetchParams, useFetch } from "@/services/hooks/useFetch"
import { useEffect, useState } from "react"
import { SubjectEditModal } from "@/components/edit-subject-modal"
import { useApiRequest } from "@/services/hooks/useApiRequest"

export function SubjectTable() {
  // const [fetchParams] = useState<FetchParams<unknown, unknown>>({
  //   endpoint: '/subjects',
  //   method: 'GET',
  //   payload: null,
  //   queryParams: null,
  // })
  // const { data } = useFetch<Subject[] | Subject>(fetchParams);
  const [listSubjects, setListSubjects] = useState<Subject[]>([]);
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>();
  const [openModal, setOpenModal] = useState<boolean>(false);
  const {
    execute: executeFetch,
    isLoading,
    error,
  } = useApiRequest<Record<string, unknown> | null, Omit<Subject, "code">, Subject>();

  useEffect(() => {
    const getData = async () => {
      const data = await executeFetch(
        'subjects',
        'GET',
        null,
        null,
      );

      setListSubjects(data as Subject[]);
    }

    getData();
  }, [executeFetch]);

  const [sorting, setSorting] = React.useState<SortingState>([])
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  )
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({})
  const [rowSelection, setRowSelection] = React.useState({})

  const onClickEdit = async (code: string, { label, description }: { label: string, description: string}) => {
    if (!selectedSubject) return;

    const result = await executeFetch(
      `subjects/${code}`,
      'PUT',
      null,
      {
        label,
        description,
      }
    );
    const copyList = listSubjects.map((s) => {
      if (s.code != selectedSubject.code) return s;
      return result as Subject;
    });

    setListSubjects(copyList);
    setSelectedSubject(undefined);
  }

  const columns: ColumnDef<Subject>[] = [
    {
      accessorKey: "code",
      header: "Mã",
      cell: ({ row }) => (
        <div className="lowercase">{row.getValue("code")}</div>
      ),
    },
    {
      accessorKey: "label",
      header: "Môn học",
      cell: ({ row }) => (
        <div className="text-left font-medium" >{row.original.label || ''}</div>
      ),
    },
    {
      accessorKey: "description",
      header: () => <div className="text-center">Mô tả</div>,
      cell: ({ row }) => (
        <div className="text-left font-medium" >{row.original.description || ''}</div>
      ),
    },
    {
      id: "actions",
      enableHiding: false,
      cell: ({ row }) => {
        const subject = row.original

        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">Mở menu</span>
                <MoreHorizontal />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                onClick={() => {
                  setSelectedSubject(subject)
                  setOpenModal(true)
                }}
              >Sửa</DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => navigator.clipboard.writeText(subject.code)}
              >
                Xoá
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )
      },
    },
  ]
  
  const table = useReactTable({
    data: listSubjects || [],
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    // getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
    },
  })

  return (
    <div className="w-full">
      <div className="flex items-center py-4">
        <Input
          placeholder="Filter emails..."
          value={(table.getColumn("label")?.getFilterValue() as string) ?? ""}
          onChange={(event) =>
            table.getColumn("label")?.setFilterValue(event.target.value)
          }
          className="max-w-sm"
        />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="ml-auto">
              Columns <ChevronDown />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {table
              .getAllColumns()
              .filter((column) => column.getCanHide())
              .map((column) => {
                return (
                  <DropdownMenuCheckboxItem
                    key={column.id}
                    className="capitalize"
                    checked={column.getIsVisible()}
                    onCheckedChange={(value) =>
                      column.toggleVisibility(!!value)
                    }
                  >
                    {column.id}
                  </DropdownMenuCheckboxItem>
                )
              })}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <div className="overflow-hidden rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  )
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-end space-x-2 py-4">
        <div className="text-muted-foreground flex-1 text-sm">
          {table.getFilteredSelectedRowModel().rows.length} of{" "}
          {table.getFilteredRowModel().rows.length} row(s) selected.
        </div>
        <div className="space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            Next
          </Button>
        </div>
      </div>
      
      {selectedSubject && (<SubjectEditModal 
        isOpen={openModal && selectedSubject != null}
        onClose={() => setOpenModal(false)}
        subject={selectedSubject}
        onConfirm={onClickEdit}
      />)}
    </div>
  )
}
