# Changelog (RU)

> Английская версия: [CHANGELOG.md](../../../CHANGELOG.md). При расхождениях приоритет у английской версии.

Все значимые изменения **Aspid.FastTools** документируются в этом файле.

Формат основан на [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
проект следует [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Добавлено

- В Unity 6.7 и новее расширения для `IStyle` и `VisualElement` задают интервалы между элементами, порядок наложения, тень блока и списки анимаций. ([#591](https://github.com/VPDPersonal/Aspid.FastTools/pull/591))
- Метод `SetBackdropFilter` для панелей Screen Space в URP доступен с Unity 6.6, а `SetTouchScrollDirection` для `ScrollView` — с Unity 6000.6.7f1. ([#591](https://github.com/VPDPersonal/Aspid.FastTools/pull/591))

## [1.1.0] — 2026-11-26

### Несовместимые изменения

- Методы `SetDirection`, `SetFill`, `SetInverted`, `SetPageSize` и `SetShowInputField` для слайдеров с типом `float` перенесены из `SliderExtensions` в `SliderFloatExtensions`. В прямых статических вызовах замените имя класса, как в <code lang="csharp">SliderFloatExtensions.SetInverted(slider, true)</code>. Также можно вызвать <code lang="csharp">slider.SetInverted(true)</code>. Пересоберите сборки, скомпилированные со старыми методами. ([#575](https://github.com/VPDPersonal/Aspid.FastTools/pull/575))

### Добавлено

- Добавлена поддержка Unity 2022.3 LTS начиная с 2022.3.62f3, включая установку по Git URL через Package Manager. В Unity 2022.3 окно выбора типа для `[SerializeReference]` предлагает конкретные классы без параметров типа, в том числе наследников обобщённых классов. ([#575](https://github.com/VPDPersonal/Aspid.FastTools/pull/575))

### Исправлено

- Кнопка создания способности остаётся внутри боковой панели Ability Catalog при поиске. ([#579](https://github.com/VPDPersonal/Aspid.FastTools/pull/579))

## [1.0.0] — 2026-11-05

Первый стабильный релиз. Нужен Unity **6000.0.53f1** или новее; все функции Inspector работают и в IMGUI, и в UI Toolkit. Prerelease-версии `1.0.0-rc.*` и их заметки лежат в [GitHub Releases](https://github.com/VPDPersonal/Aspid.FastTools/releases).

### Добавлено

- `SerializableType` и `SerializableMonoScript` хранят `System.Type` в компоненте или ассете; `[TypeSelector]` выбирает его в Inspector из совместимых типов.
- SerializeReference Selector выбирает класс поля `[SerializeReference]` и переносит совместимые данные при смене класса.
- `ComponentTypeSelector` меняет добавленный компонент на производный класс без потери общих значений полей.
- Project References находит потерянные ссылки `[SerializeReference]` и имена `SerializableType` по всему проекту и чинит их группами; проверки при сборке и в CI ловят новые.
- `EnumValues` сопоставляет значениям enum данные, которые редактируются в Inspector, включая флаги.
- `this.Marker()` открывает маркер профайлера с именем из типа, метода и строки вызова; его строит source generator.
- Анализаторы `AFT0001`–`AFT0014` сообщают в IDE о неверном использовании `[TypeSelector]` и `this.Marker()`.
- VisualElement Extensions задают свойства, стили и события элемента цепочкой.
- SerializedProperty Extensions обновляют объект, записывают значение и применяют изменение одной цепочкой.
- Editor Helpers: `GetDisplayName()` и `GetDisplayNameWithIndex()` дают объектам и компонентам читаемые имена.
- Окно FastTools (**Tools → Aspid 🐍 → FastTools**) с вкладками Welcome, Asset References, Project References и Settings и темы для окон FastTools.
- Сэмплы для каждой функции и Agent Skills, которые учат агента писать код с FastTools.

[1.1.0]: https://github.com/VPDPersonal/Aspid.FastTools/releases/tag/v1.1.0
[1.0.0]: https://github.com/VPDPersonal/Aspid.FastTools/releases/tag/v1.0.0
