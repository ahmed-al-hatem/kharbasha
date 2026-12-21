import { Alert } from "../packages/ui/src/components/alert";
export default function AlertExample() {
  return (
    <div className="grid gap-4">
      <Alert size="sm">
        <Alert.Title>Offline editing is available.</Alert.Title>
      </Alert>
      <Alert variant="success">
        <Alert.Title>Sketch saved</Alert.Title>
        <Alert.Description>Find it in your journal.</Alert.Description>
      </Alert>
      <Alert variant="warning">
        <Alert.Title>One page remains.</Alert.Title>
      </Alert>
      <Alert size="lg" variant="error">
        <Alert.Title>Sync failed</Alert.Title>
        <Alert.Description>
          Your edits are still on this device.
        </Alert.Description>
      </Alert>
    </div>
  );
}
