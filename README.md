# @2e32/react-month-view

[Русский (ru)](README.ru.md)

MonthView is a React component for selecting a month.

## Installation

npm

```bash
npm i @2e32/react-month-view
```

yarn

```bash
yarn add @2e32/react-month-view
```

## Usage

App.tsx

```tsx
// Once (css import)
import '@2e32/react-month-view/css';

import Page from './Page';

const App = () => <Page />;

export default App;
```

Page.tsx

```tsx
import { useState } from 'react';
// Import the component
import MonthView from '@2e32/react-month-view';

const Page = () => {
  const [value, setValue] = useState<number>();

  return <MonthView value={value} onChange={setValue} />;
};

export default Page;
```

## Props

<table>
  <thead>
    <tr>
      <th>Name</th>
      <th>Type</th>
      <th>Default</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>value</td>
      <td>
        <code>number</code>
      </td>
      <td></td>
      <td>Selected month (0–11).</td>
    </tr>
    <tr>
      <td>options</td>
      <td>
        <code>number[]</code>
      </td>
      <td></td>
      <td>
        Custom list of months (0–11). If not set, all 12 months are displayed.
      </td>
    </tr>
    <tr>
      <td>optionsPerRow</td>
      <td>
        <code>number</code>
      </td>
      <td>
        <code>3</code>
      </td>
      <td>Months per row (1–12).</td>
    </tr>
    <tr>
      <td>locale</td>
      <td>
        <code>string</code>
      </td>
      <td>browser default</td>
      <td>Locale for month names (e.g. <code>'en-US'</code>, <code>'ru-RU'</code>).</td>
    </tr>
    <tr>
      <td>className</td>
      <td>
        <code>string</code>
      </td>
      <td></td>
      <td>CSS class for the root container.</td>
    </tr>
    <tr>
      <td>style</td>
      <td>
        <code>React.CSSProperties</code>
      </td>
      <td></td>
      <td>Inline styles for the root container.</td>
    </tr>
    <tr>
      <td>rowClassName</td>
      <td>
        <code>string</code>
      </td>
      <td></td>
      <td>CSS class for each row container.</td>
    </tr>
    <tr>
      <td>disabled</td>
      <td>
        <code>boolean</code>
      </td>
      <td>
        <code>false</code>
      </td>
      <td>Disables all options.</td>
    </tr>
    <tr>
      <td>block</td>
      <td>
        <code>boolean</code>
      </td>
      <td>
        <code>false</code>
      </td>
      <td>Expands component to 100% of available width.</td>
    </tr>
    <tr>
      <td>showCurrent</td>
      <td>
        <code>boolean</code>
      </td>
      <td>
        <code>false</code>
      </td>
      <td>Highlights the current month.</td>
    </tr>
    <tr>
      <td>allowDeselect</td>
      <td>
        <code>boolean</code>
      </td>
      <td>
        <code>false</code>
      </td>
      <td>Allows deselecting the currently selected month.</td>
    </tr>
    <tr>
      <td>optionContent</td>
      <td>
        <code>function</code>
      </td>
      <td></td>
      <td>
        Custom label for month option. Use for text changes (full name, uppercase, number, etc.) without replacing the entire option markup.
        <br />
        <br />
        <code>
          (props: MonthName) => React.ReactNode
        </code>
      </td>
    </tr>
    <tr>
      <td>optionDisabled</td>
      <td>
        <code>(month: number) => boolean</code>
      </td>
      <td></td>
      <td>Disables a specific month.</td>
    </tr>
    <tr>
      <td>renderOption</td>
      <td>
        <code>function</code>
      </td>
      <td></td>
      <td>
        Custom render for month option. Use for structural changes: custom markup, different component, visual or style modifications.
        <br />
        <br />
        <code>
          (props: MonthViewRenderOptionProps) => React.ReactNode
        </code>
      </td>
    </tr>
    <tr>
      <td>onSelect</td>
      <td>
        <code>function</code>
      </td>
      <td></td>
      <td>
        Called when a new month is selected.
        <br />
        <br />
        <code>(month: number) => void</code>
      </td>
    </tr>
    <tr>
      <td>onDeselect</td>
      <td>
        <code>function</code>
      </td>
      <td></td>
      <td>
        Called when the current month is deselected (if <code>allowDeselect</code> is enabled).
        <br />
        <br />
        <code>(month: number) => void</code>
      </td>
    </tr>
    <tr>
      <td>onChange</td>
      <td>
        <code>function</code>
      </td>
      <td></td>
      <td>
        Called when selection changes.
        <br />
        <br />
        <code>
          (month: number) => void
        </code>
        <br />
        <code>
          (month: number | undefined) => void
        </code>
        when <code>allowDeselect</code> is <code>true</code>.
      </td>
    </tr>
  </tbody>
</table>

## Examples

See [storybook](https://github.com/2e32/react-month-view-storybook).

## License

[MIT](https://choosealicense.com/licenses/mit)
