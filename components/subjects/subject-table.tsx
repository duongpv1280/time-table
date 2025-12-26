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
import { useState } from "react"
import { Modal, ModalDialog } from "react-bootstrap"
import ItemCell from "@/components/item-cell"

export function SubjectTable() {
  const [fetchParams, setFetchParams] = useState<FetchParams<unknown, unknown>>({
    endpoint: '/api/v1/subjects',
    method: 'GET',
    payload: null,
    queryParams: null,
  })
  const { data } = useFetch<Subject[] | Subject>(fetchParams);
  const [listSubjects, setListSubjects] = useState<Subject[]>([]);
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>();
  const [openModal, setOpenModal] = useState<boolean>(false);

  React.useEffect(() => {
    if (!data) return;
    console.log(data);
    if (fetchParams.method === 'PUT') {
      const resData = data as Subject;
      const list: Subject[] = listSubjects.map((s) => {
        if (s.code === (data as Subject).code) {
          return resData;
        }
        return s;
      })
      setListSubjects(list);
    } else {
      setListSubjects(data as Subject[])
    }
  }, [data])

  const [sorting, setSorting] = React.useState<SortingState>([])
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  )
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({})
  const [rowSelection, setRowSelection] = React.useState({})

  const onClickEdit = async () => {
    if (!selectedSubject) return;
    setFetchParams({
      endpoint: `/api/v1/subjects/${selectedSubject.code}`,
      method: 'PUT',
      payload: {
        label: selectedSubject?.label,
        description: selectedSubject?.description,
      },
      queryParams: null,
    });
    setSelectedSubject(null);
  }

  const onSubjectChange = (e: string, field: "label" | "description") => {
    console.log(e)
    if (field == "label")
      setSelectedSubject((prev) => {
        return {
          ...prev,
          label: e,
        } as Subject
      })
    else
      setSelectedSubject((prev) => {
        return {
          ...prev,
          description: e,
        } as Subject
      })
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
                <span className="sr-only">Open menu</span>
                <MoreHorizontal />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                onClick={() => {
                  setSelectedSubject(subject)
                  setOpenModal(true)
                }}
              >Edit</DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => navigator.clipboard.writeText(subject.code)}
              >
                Copy payment ID
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>View customer</DropdownMenuItem>
              <DropdownMenuItem>View payment details</DropdownMenuItem>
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
    getPaginationRowModel: getPaginationRowModel(),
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
      <ModalDialog hidden={!openModal} >
        <Modal show={openModal} size="sm" centered={true}>
          <h2 className="w-full">{selectedSubject?.code}</h2>
          <Input 
            value={selectedSubject?.label} 
            onChange={(e) => {
              e.preventDefault();
              const newSubject = {...selectedSubject};
              newSubject.label = e.target.value;
              setSelectedSubject(newSubject as Subject);
            }}
          />
          <Input value={selectedSubject?.description || ''} />
          <Button onClick={() => {
            onClickEdit();
            setOpenModal(false);
          }} />
        </Modal>
      </ModalDialog>
    </div>
  )
}
