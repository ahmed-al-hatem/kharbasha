"use client";
import { memo, useId } from "react";
import {
  Alert,
  Badge,
  Button,
  Card,
  CardTitle,
  Checkbox,
  Icon,
  Input,
  Label,
  Switch,
  Tabs,
} from "@kharbasha/ui";
import { Plus, Trash2 } from "lucide-react";

/** Real kit components. Memoized, because only CSS variables change with the theme. */
export const Preview = memo(function Preview() {
  const id = useId();
  return (
    <div className="preview" lang="en">
      <div className="flex flex-wrap items-center gap-4">
        <Button size="sm">
          <Icon icon={Plus} />
          Add page
        </Button>
        <Button size="sm" variant="secondary">
          Preview
        </Button>
        <Button size="sm" variant="destructive">
          <Icon icon={Trash2} />
          Tear out
        </Button>
        <Button size="sm" disabled>
          Saved
        </Button>
      </div>
      <div className="flex flex-wrap gap-2">
        <Badge>New</Badge>
        <Badge variant="outline">Draft</Badge>
        <Badge variant="success">Done</Badge>
        <Badge variant="warning">Due soon</Badge>
        <Badge variant="info">Shared</Badge>
        <Badge variant="error">Late</Badge>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid content-start gap-2">
          <Label htmlFor={id + "title"}>Title</Label>
          <Input id={id + "title"} placeholder="Biology notes" />
        </div>
        <div className="grid content-start gap-2">
          <Label htmlFor={id + "page"}>Page</Label>
          <Input
            id={id + "page"}
            defaultValue="twelve"
            invalid
            aria-describedby={id + "error"}
          />
          <p id={id + "error"} className="text-sm font-semibold dark:text-red">
            Use a number, such as 12.
          </p>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-6">
        <span className="flex items-center gap-3">
          <Checkbox id={id + "lines"} defaultChecked />
          <Label htmlFor={id + "lines"}>Ruled lines</Label>
        </span>
        <span className="flex items-center gap-3">
          <Switch id={id + "sync"} defaultChecked />
          <Label htmlFor={id + "sync"}>Sync pages</Label>
        </span>
      </div>
      <Tabs defaultValue="today" size="sm">
        <Tabs.List aria-label="Notebook sections">
          <Tabs.Trigger value="today">Today</Tabs.Trigger>
          <Tabs.Trigger value="week">This week</Tabs.Trigger>
        </Tabs.List>
        <Tabs.Content value="today">
          Label the cell diagram.{" "}
          <span className="text-muted-foreground">Due at 16:00</span>
        </Tabs.Content>
        <Tabs.Content value="week">
          Finish chapter four.{" "}
          <span className="text-muted-foreground">Due on Thursday</span>
        </Tabs.Content>
      </Tabs>
      <div className="grid gap-4 sm:grid-cols-2">
        {/* The preview shows how alerts look, so nothing is announced. */}
        <Alert size="sm" variant="info" role="note">
          <Alert.Title>Two people are reading</Alert.Title>
        </Alert>
        <Alert size="sm" variant="success" role="note">
          <Alert.Title>Page saved</Alert.Title>
        </Alert>
        <Alert size="sm" variant="warning" role="note">
          <Alert.Title>Three pages left</Alert.Title>
        </Alert>
        <Alert size="sm" variant="error" role="note">
          <Alert.Title>Sync stopped</Alert.Title>
        </Alert>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Card size="sm" variant="note">
          <CardTitle>Sticky note</CardTitle>
          <p className="text-mini">
            Bring the{" "}
            <a className="text-link underline" href="#preview">
              lab checklist
            </a>
            .
          </p>
        </Card>
        <Card size="sm" lang="ar" dir="rtl">
          <CardTitle>ملاحظة</CardTitle>
          <p className="text-mini">
            اكتب فكرتك أولاً،{" "}
            <a className="text-link underline" href="#preview">
              ثم رتّبها
            </a>
            .
          </p>
        </Card>
      </div>
    </div>
  );
});
