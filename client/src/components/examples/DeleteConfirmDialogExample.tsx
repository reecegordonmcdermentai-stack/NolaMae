import { useState } from "react";
import DeleteConfirmDialog from "../DeleteConfirmDialog";
import { Button } from "@/components/ui/button";

export default function DeleteConfirmDialogExample() {
  const [open, setOpen] = useState(true);

  return (
    <div className="p-4">
      <Button onClick={() => setOpen(true)}>Open Dialog</Button>
      <DeleteConfirmDialog
        open={open}
        onConfirm={() => {
          console.log("Confirmed delete");
          setOpen(false);
        }}
        onCancel={() => {
          console.log("Cancelled delete");
          setOpen(false);
        }}
      />
    </div>
  );
}
