# @2e32/react-month-view

[English (en)](README.md)

React-компонент для выбора месяца. Отображает месяцы в виде сетки.

## Установка

npm

```bash
npm i @2e32/react-month-view
```

yarn

```bash
yarn add @2e32/react-month-view
```

## Использование

App.tsx

```tsx
// Единожды подключить стиль на уровне приложения (точки входа)
import '@2e32/react-month-view/css';

import Page from './Page';

const App = () => <Page />;

export default App;
```

Page.tsx

```tsx
import { useState } from 'react';
// Импортировать компонент
import MonthView from '@2e32/react-month-view';

const Page = () => {
  const [value, setValue] = useState<number>();

  return <MonthView value={value} onChange={setValue} />;
};

export default Page;
```

## Свойства

<table>
  <thead>
    <tr>
      <th>Название</th>
      <th>Тип</th>
      <th>Значение по умолчанию</th>
      <th>Описание</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>value</td>
      <td>
        <code>number</code>
      </td>
      <td></td>
      <td>Выбранный месяц (0–11).</td>
    </tr>
    <tr>
      <td>options</td>
      <td>
        <code>number[]</code>
      </td>
      <td></td>
      <td>
        Пользовательский список месяцев (0–11). Если не задан, отображаются все 12 месяцев.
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
      <td>Количество месяцев в строке (1–12).</td>
    </tr>
    <tr>
      <td>locale</td>
      <td>
        <code>string</code>
      </td>
      <td>по умолчанию браузера</td>
      <td>Локаль для названий месяцев (например, <code>'en-US'</code>, <code>'ru-RU'</code>).</td>
    </tr>
    <tr>
      <td>className</td>
      <td>
        <code>string</code>
      </td>
      <td></td>
      <td>CSS-класс корневого контейнера.</td>
    </tr>
    <tr>
      <td>style</td>
      <td>
        <code>React.CSSProperties</code>
      </td>
      <td></td>
      <td>Inline-стили корневого контейнера.</td>
    </tr>
    <tr>
      <td>rowClassName</td>
      <td>
        <code>string</code>
      </td>
      <td></td>
      <td>CSS-класс для контейнера строки.</td>
    </tr>
    <tr>
      <td>disabled</td>
      <td>
        <code>boolean</code>
      </td>
      <td>
        <code>false</code>
      </td>
      <td>Отключает все опции.</td>
    </tr>
    <tr>
      <td>block</td>
      <td>
        <code>boolean</code>
      </td>
      <td>
        <code>false</code>
      </td>
      <td>Растягивает компонент на 100% доступной ширины.</td>
    </tr>
    <tr>
      <td>showCurrent</td>
      <td>
        <code>boolean</code>
      </td>
      <td>
        <code>false</code>
      </td>
      <td>Подсвечивает текущий месяц.</td>
    </tr>
    <tr>
      <td>allowDeselect</td>
      <td>
        <code>boolean</code>
      </td>
      <td>
        <code>false</code>
      </td>
      <td>Разрешает сброс текущего выбора.</td>
    </tr>
    <tr>
      <td>optionContent</td>
      <td>
        <code>function</code>
      </td>
      <td></td>
      <td>
        Кастомный текст (label) опции месяца. Используйте для изменения текста (полное название, верхний регистр, номер и т.д.) без замены всей разметки опции.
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
      <td>Отключает конкретный месяц.</td>
    </tr>
    <tr>
      <td>renderOption</td>
      <td>
        <code>function</code>
      </td>
      <td></td>
      <td>
        Кастомный рендер опции месяца. Подходит для структурных изменений: другая разметка, другой компонент, изменение визуальной части, стилей.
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
        Вызывается при выборе нового месяца.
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
        Вызывается при снятии выбора (если включен <code>allowDeselect</code>).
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
        Вызывается при изменении выбора.
        <br />
        <br />
        <code>
          (month: number) => void
        </code>
        <br />
        <code>
          (month: number | undefined) => void
        </code>
        когда <code>allowDeselect</code> равно <code>true</code>.
      </td>
    </tr>
  </tbody>
</table>

## Примеры

Смотри [storybook](https://github.com/2e32/react-month-view-storybook).

## Лицензия

[MIT](https://choosealicense.com/licenses/mit)
