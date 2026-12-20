# Toast · FR-071

Mount one provider and viewport per notification region. Render a root per event. The viewport stacks notifications at the block and inline end of the screen, following the document direction. Mount it at application level outside clipped or transformed ancestors.

```tsx
import { Toast } from "@kharbasha/ui";

<Toast.Provider label="تنبيه">
  <Toast.Root variant="success" defaultOpen>
    <Toast.Title>حُفظت التغييرات</Toast.Title>
    <Toast.Description>يمكنك مراجعة سجل التعديلات.</Toast.Description>
    <Toast.Action altText="سجل التعديلات" asChild>
      <a href="/history">عرض السجل</a>
    </Toast.Action>
    <Toast.Close>إغلاق</Toast.Close>
  </Toast.Root>
  <Toast.Viewport label="التنبيهات ({hotkey})" />
</Toast.Provider>
```

| Part | Prop | Contract |
| --- | --- | --- |
| Provider | label, duration, swipeDirection | Localized announcement prefix, Radix duration in milliseconds and dismissal direction (down by default) |
| Toast or Toast.Root | variant | default, success, info, warning, error |
| Root | size | sm, md (default), lg |
| Root | type | background (polite) by default, foreground (assertive) for error. Override based on urgency |
| Root | open, defaultOpen, onOpenChange | Controlled or uncontrolled visibility. Defaults to open. Respect false on dismissal |
| Root | loading, duration | Loading uses a dashed border and aria-busy. Mount pending notifications with loading to suspend automatic dismissal. For a fresh announcement render the result as a new event with a new key |
| Title, Description | children | State the outcome in text, independent of the severity color |
| Action | altText, disabled, onClick | Provide an alternate path to the action. Use only for optional actions |
| Close | children, disabled | Defaults to Close. Supply a translated label in the current language |
| Viewport | label, hotkey | Localized region name including the optional {hotkey} placeholder. F8 is the default |
| DOM parts | ref, className, asChild | Native element props and React 19 refs. Preserve the list and list-item semantics |

F8 moves focus to the viewport. Tab and Shift+Tab traverse the notifications. Enter or Space activates buttons. Escape dismisses a focused notification. Pointer hover and keyboard focus pause the timer. Reduced motion suppresses the swipe transition.

The measured small hard shadow, mini card outline and note colors provide the shape. Derived padding uses spacing steps 3, 4 and 6, with the dialog width token as the viewport cap. All controls use the shared touch-target token.
