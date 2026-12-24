"use client";
import { Pagination } from "../packages/ui/src/components/pagination";

export default function PaginationExample() {
  return (
    <div className="grid gap-6">
      <Pagination>
        <Pagination.Content>
          <Pagination.Item>
            <Pagination.Previous href="#page-0" disabled />
          </Pagination.Item>
          <Pagination.Item>
            <Pagination.Link href="#page-1" isActive>
              1
            </Pagination.Link>
          </Pagination.Item>
          <Pagination.Item>
            <Pagination.Link href="#page-2">2</Pagination.Link>
          </Pagination.Item>
          <Pagination.Item>
            <Pagination.Link href="#page-3">3</Pagination.Link>
          </Pagination.Item>
          <Pagination.Item>
            <Pagination.Ellipsis />
          </Pagination.Item>
          <Pagination.Item>
            <Pagination.Link href="#page-12">12</Pagination.Link>
          </Pagination.Item>
          <Pagination.Item>
            <Pagination.Next href="#page-2" />
          </Pagination.Item>
        </Pagination.Content>
      </Pagination>
      <Pagination aria-label="Results pages">
        <Pagination.Content>
          <Pagination.Item>
            <Pagination.Previous href="#page-2" iconOnly />
          </Pagination.Item>
          <Pagination.Item>
            <span className="text-sm text-muted-foreground">Page 3 of 12</span>
          </Pagination.Item>
          <Pagination.Item>
            <Pagination.Next href="#page-4" iconOnly />
          </Pagination.Item>
        </Pagination.Content>
      </Pagination>
    </div>
  );
}
