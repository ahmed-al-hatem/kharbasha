"use client";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "../packages/ui/src/components/card";
import { Badge } from "../packages/ui/src/components/badge";

export default function CardExample() {
  return (
    <div className="grid gap-5">
      <Card>
        <CardHeader>
          <CardTitle>Field journal</CardTitle>
          <CardDescription>Saturday, 9 AM · Damascus</CardDescription>
        </CardHeader>
        <CardContent>
          Sketch the old courtyard before the afternoon light moves.
        </CardContent>
        <CardFooter>
          <Badge variant="info">Architecture</Badge>
        </CardFooter>
      </Card>
      <Card variant="note" size="sm">
        Pack a pencil and a spare eraser.
      </Card>
      <Card variant="outline" size="lg" asChild>
        <a href="https://www.openstreetmap.org/">Open the map</a>
      </Card>
    </div>
  );
}
