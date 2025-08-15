import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "~/components/ui/select";
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem } from "~/components/ui/pagination";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "~/components/ui/table";
import { PaginationLink, PaginationNext, PaginationPrevious } from "~/components/ui/pagination";
import { useDebouncedCallback } from "~/hooks/use-debounced-callback";
import { useRevalidator, useSearchParams } from "react-router";
import { DEFAULT } from "~/common/const/default";
import { getEmployees } from "~/api/employee/api";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import type { Route } from "./+types/page";
import { useState } from "react";
import { format } from "date-fns";

export const meta: Route.MetaFunction = ({ loaderData }) => {
  return [
    { title: "Employee Directory" },
    { name: "description", content: "List of employees with pagination and caching." },
    ...(loaderData
      ? [
          { property: "og:title", content: "Employee Directory" },
          { property: "og:description", content: `Currently showing ${loaderData?.data?.data.length} employees.` },
        ]
      : []),
  ];
};

export async function loader({ request }: Route.LoaderArgs) {
  const url = new URL(request.url);
  const page = Number(url.searchParams.get("page")) || 1;
  const per_page = Number(url.searchParams.get("per_page")) || 10;
  const search = url.searchParams.get("search") || "";

  const data = await getEmployees({
    page,
    per_page,
    search,
  });

  return data;
}

export async function clientLoader({ serverLoader }: Route.ClientLoaderArgs) {
  return serverLoader();
}

clientLoader.hydrate = true;

export default function Page({ loaderData }: Route.ComponentProps) {
  const [searchParams, setSearchParams] = useSearchParams({
    page: String(1),
    per_page: String(10),
    search: "",
  });
  const searchQuery = searchParams.get("search") || "";
  const revalidator = useRevalidator();
  const [search, setSearch] = useState<string>(searchQuery);
  const data = loaderData.data?.data;
  const meta = loaderData.data?.meta;

  const currentPage = Number(searchParams.get("page"));
  const goToPage = (page: number) => setSearchParams({ page: String(page) });
  const pages = Array.from({ length: meta?.total_pages || 1 }, (_, i) => i + 1);

  const debouncedUpdate = useDebouncedCallback((searchValue: string) => {
    updateSearchParams({
      search: searchValue,
      page: "1",
    });
  }, DEFAULT.DEBOUNCE_INPUT);

  const handleSearch = (searchValue: string) => {
    setSearch(searchValue);
    debouncedUpdate(searchValue);
  };

  const updateSearchParams = (newParams: Record<string, string>) => {
    setSearchParams((prev) => ({
      ...Object.fromEntries(prev.entries()),
      ...newParams,
    }));
  };

  return (
    <div className="min-h-screen bg-background text-foreground p-6 fade-in-up">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-primary">Employee Data (React Router v7 Cache)</h1>
          <Button onClick={() => revalidator.revalidate()} className="bg-primary text-primary-foreground hover:bg-primary/90">
            Revalidate Data
          </Button>
        </div>

        <div className="bg-card rounded-lg shadow-md p-6 mb-6 border border-border">
          <div className="flex flex-col md:flex-row md:items-center gap-4 mb-6">
            <Input
              type="text"
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Search employees by name..."
              className="border-border focus:ring-ring flex-1"
            />

            <Select
              value={searchParams.get("per_page") || "10"}
              onValueChange={(value) => {
                setSearchParams((prev) => ({
                  ...Object.fromEntries(prev.entries()),
                  per_page: value,
                  page: "1",
                }));
              }}>
              <SelectTrigger className="w-[180px] border-border focus:ring-ring">
                <SelectValue placeholder="Items per page" />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
                <SelectGroup>
                  <SelectLabel className="text-muted-foreground">Items per page</SelectLabel>
                  <SelectItem value="10">10</SelectItem>
                  <SelectItem value="20">20</SelectItem>
                  <SelectItem value="30">30</SelectItem>
                  <SelectItem value="40">40</SelectItem>
                  <SelectItem value="50">50</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>

          <div className="border border-border rounded-lg overflow-hidden">
            <Table>
              <TableHeader className="bg-secondary">
                <TableRow>
                  <TableHead className="text-secondary-foreground">ID</TableHead>
                  <TableHead className="text-secondary-foreground">Name</TableHead>
                  <TableHead className="text-secondary-foreground">Phone</TableHead>
                  <TableHead className="text-secondary-foreground">Position</TableHead>
                  <TableHead className="text-secondary-foreground">Created At</TableHead>
                  <TableHead className="text-secondary-foreground">Updated At</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data?.map((employee) => {
                  const createdAt = employee.createdAt && format(new Date(employee.createdAt), "dd LLLL yyyy");
                  const updatedAt = employee.updatedAt && format(new Date(employee.updatedAt), "dd LLLL yyyy");
                  return (
                    <TableRow key={employee.id} className="hover:bg-accent/50 transition-colors">
                      <TableCell className="font-medium">{employee.id}</TableCell>
                      <TableCell>{employee.name}</TableCell>
                      <TableCell>{employee.phone}</TableCell>
                      <TableCell>{employee.position}</TableCell>
                      <TableCell>{createdAt}</TableCell>
                      <TableCell>{updatedAt}</TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </div>

        <div className="flex justify-center">
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    if (currentPage > 1) goToPage(currentPage - 1);
                  }}
                  className="border-border hover:bg-accent"
                />
              </PaginationItem>

              {pages.map((p) => (
                <PaginationItem key={p}>
                  <PaginationLink
                    href="#"
                    isActive={p === currentPage}
                    onClick={(e) => {
                      e.preventDefault();
                      goToPage(p);
                    }}
                    className={p === currentPage ? "bg-primary text-primary-foreground" : "border-border hover:bg-accent"}>
                    {p}
                  </PaginationLink>
                </PaginationItem>
              ))}

              {meta?.total_pages && meta?.total_pages > 5 && (
                <PaginationItem>
                  <PaginationEllipsis />
                </PaginationItem>
              )}

              <PaginationItem>
                <PaginationNext
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    if (currentPage < (meta?.total_pages ?? 1)) goToPage(currentPage + 1);
                  }}
                  className="border-border hover:bg-accent"
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      </div>
    </div>
  );
}
