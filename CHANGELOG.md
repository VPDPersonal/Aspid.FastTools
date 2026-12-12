# Changelog

> Русская версия: [Website/i18n/ru/CHANGELOG.md](Website/i18n/ru/CHANGELOG.md).

All notable changes to **Aspid.FastTools** will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- UI Toolkit extensions for gaps, stacking order, box shadows and animation lists on `IStyle` and `VisualElement` in Unity 6.7 and later. ([#591](https://github.com/VPDPersonal/Aspid.FastTools/pull/591))
- `SetBackdropFilter` for screen-space panels in URP from Unity 6.6 and `SetTouchScrollDirection` for `ScrollView` from Unity 6000.6.7f1. ([#591](https://github.com/VPDPersonal/Aspid.FastTools/pull/591))

## [1.1.0] — 2026-11-26

### Breaking Changes

- The float slider methods `SetDirection`, `SetFill`, `SetInverted`, `SetPageSize`, and `SetShowInputField` moved from `SliderExtensions` to `SliderFloatExtensions`. For direct static calls, replace the class name, as in <code lang="csharp">SliderFloatExtensions.SetInverted(slider, true)</code>. You can also call <code lang="csharp">slider.SetInverted(true)</code>. Rebuild any assemblies compiled against the old methods. ([#575](https://github.com/VPDPersonal/Aspid.FastTools/pull/575))

### Added

- Added support for Unity 2022.3 LTS starting with 2022.3.62f3, including installation from a Git URL in Package Manager. On Unity 2022.3, the `[SerializeReference]` picker offers concrete non-generic classes, including subclasses of generic classes. ([#575](https://github.com/VPDPersonal/Aspid.FastTools/pull/575))

### Fixed

- Keep the create button inside the Ability Catalog sidebar when searching. ([#579](https://github.com/VPDPersonal/Aspid.FastTools/pull/579))

## [1.0.0] — 2026-11-05

First stable release. Unity **6000.0.53f1** or newer; every Inspector feature works in both IMGUI and UI Toolkit. The `1.0.0-rc.*` prereleases and their notes are on [GitHub Releases](https://github.com/VPDPersonal/Aspid.FastTools/releases).

### Added

- `SerializableType` and `SerializableMonoScript` store a `System.Type` in a component or an asset; `[TypeSelector]` picks it in the Inspector from compatible types.
- SerializeReference Selector picks the class of a `[SerializeReference]` field and carries compatible data over when the class changes.
- `ComponentTypeSelector` changes an added component to a derived class without losing shared field values.
- Project References finds missing `[SerializeReference]` references and `SerializableType` names across the project and repairs them in groups; the build and CI checks catch new ones.
- `EnumValues` maps enum keys to values that you edit in the Inspector, flags included.
- `this.Marker()` opens a profiler marker named after the type, the method and the line of the call; a source generator builds it.
- Analyzers `AFT0001`–`AFT0014` report `[TypeSelector]` and `this.Marker()` misuse in the IDE.
- VisualElement Extensions set element properties, styles and events in a chain.
- SerializedProperty Extensions update the object, write a value and apply the change in one chain.
- Editor Helpers: `GetDisplayName()` and `GetDisplayNameWithIndex()` label objects and components with readable names.
- The FastTools window (**Tools → Aspid 🐍 → FastTools**) with the Welcome, Asset References, Project References and Settings tabs, and themes for the FastTools windows.
- Samples for every feature, and Agent Skills that teach a coding agent to write code with FastTools.

[1.1.0]: https://github.com/VPDPersonal/Aspid.FastTools/releases/tag/v1.1.0
[1.0.0]: https://github.com/VPDPersonal/Aspid.FastTools/releases/tag/v1.0.0
