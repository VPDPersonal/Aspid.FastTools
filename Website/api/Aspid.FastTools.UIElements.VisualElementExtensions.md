---
title: "Class VisualElementExtensions"
sidebar_label: "VisualElementExtensions"
description: "Class VisualElementExtensions — Aspid.FastTools API reference"
hide_title: true
pagination_prev: null
pagination_next: null
---
# Class VisualElementExtensions {#Aspid_FastTools_UIElements_VisualElementExtensions}

Namespace: [Aspid.FastTools.UIElements](Aspid.FastTools.UIElements.md)  
Assembly: Aspid.FastTools.dll  

Provides extension methods for [`VisualElement`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement.html).

```csharp
public static class VisualElementExtensions
```

#### Inheritance

[object](https://learn.microsoft.com/dotnet/api/system.object) ← 
[VisualElementExtensions](Aspid.FastTools.UIElements.VisualElementExtensions.md)


## Methods

### AddBoldUnityFontStyleAndWeight\<T\>\(T\) {#Aspid_FastTools_UIElements_VisualElementExtensions_AddBoldUnityFontStyleAndWeight__1___0_}

Adds bold to [`unityFontStyleAndWeight`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-unityFontStyleAndWeight.html), preserving any inline italic style.

```csharp
public static T AddBoldUnityFontStyleAndWeight<T>(this T element) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Transitions: [`Normal`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/FontStyle.Normal.html) → [`Bold`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/FontStyle.Bold.html),
[`Italic`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/FontStyle.Italic.html) → [`BoldAndItalic`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/FontStyle.BoldAndItalic.html).
Other values are left unchanged.
Only the inline [`unityFontStyleAndWeight`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-unityFontStyleAndWeight.html) value is read; a bold or italic
style resolved from USS (with no inline value set) reports as [`Normal`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/FontStyle.Normal.html)
and is therefore not preserved.

### AddChild\<T\>\(T, VisualElement?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_AddChild__1___0_UnityEngine_UIElements_VisualElement_}

Adds an element to the [`contentContainer`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-contentContainer.html) of this element.

```csharp
public static T AddChild<T>(this T element, VisualElement? child) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`child` VisualElement?

The child element to add; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> leaves the element unchanged.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Exceptions

 [InvalidOperationException](https://learn.microsoft.com/dotnet/api/system.invalidoperationexception)

A non-null child is added to an element without a [`contentContainer`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-contentContainer.html), such as a [`ListView`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.ListView.html) or a [`TreeView`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.TreeView.html).

### AddChildIf\<T\>\(T, bool, VisualElement?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_AddChildIf__1___0_System_Boolean_UnityEngine_UIElements_VisualElement_}

Conditionally adds an element to the [`contentContainer`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-contentContainer.html) of this element.

```csharp
public static T AddChildIf<T>(this T element, bool condition, VisualElement? child) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`child` VisualElement?

The child element to add; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> leaves the element unchanged.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Exceptions

 [InvalidOperationException](https://learn.microsoft.com/dotnet/api/system.invalidoperationexception)

A non-null child is added to an element without a [`contentContainer`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-contentContainer.html), such as a [`ListView`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.ListView.html) or a [`TreeView`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.TreeView.html).

### AddChildren\<T\>\(T, params VisualElement?\[\]?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_AddChildren__1___0_UnityEngine_UIElements_VisualElement___}

Adds an array of child elements to the [`contentContainer`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-contentContainer.html) of this element.

```csharp
public static T AddChildren<T>(this T element, params VisualElement?[]? children) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`children` VisualElement?\[\]?

The children to add; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Exceptions

 [InvalidOperationException](https://learn.microsoft.com/dotnet/api/system.invalidoperationexception)

A non-null child is added to an element without a [`contentContainer`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-contentContainer.html), such as a [`ListView`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.ListView.html) or a [`TreeView`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.TreeView.html).

### AddChildren\<T\>\(T, List\<VisualElement\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_AddChildren__1___0_System_Collections_Generic_List_UnityEngine_UIElements_VisualElement__}

Adds a list of child elements to the [`contentContainer`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-contentContainer.html) of this element.

```csharp
public static T AddChildren<T>(this T element, List<VisualElement>? children) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`children` [List](https://learn.microsoft.com/dotnet/api/system.collections.generic.list-1)\<VisualElement\>?

The children to add; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Exceptions

 [InvalidOperationException](https://learn.microsoft.com/dotnet/api/system.invalidoperationexception)

A non-null child is added to an element without a [`contentContainer`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-contentContainer.html), such as a [`ListView`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.ListView.html) or a [`TreeView`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.TreeView.html).

### AddChildren\<T\>\(T, IEnumerable\<VisualElement?\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_AddChildren__1___0_System_Collections_Generic_IEnumerable_UnityEngine_UIElements_VisualElement__}

Adds an enumerable of child elements to the [`contentContainer`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-contentContainer.html) of this element.

```csharp
public static T AddChildren<T>(this T element, IEnumerable<VisualElement?>? children) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`children` [IEnumerable](https://learn.microsoft.com/dotnet/api/system.collections.generic.ienumerable-1)\<VisualElement?\>?

The children to add; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

<code class="paramref">children</code> is copied before the first change, so it may be the live
[`Children`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement.Children.html) of this or another element.

#### Exceptions

 [InvalidOperationException](https://learn.microsoft.com/dotnet/api/system.invalidoperationexception)

A non-null child is added to an element without a [`contentContainer`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-contentContainer.html), such as a [`ListView`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.ListView.html) or a [`TreeView`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.TreeView.html).

### AddChildren\<T\>\(T, ReadOnlySpan\<VisualElement\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_AddChildren__1___0_System_ReadOnlySpan_UnityEngine_UIElements_VisualElement__}

Adds a read-only span of child elements to the [`contentContainer`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-contentContainer.html) of this element.

```csharp
public static T AddChildren<T>(this T element, ReadOnlySpan<VisualElement> children) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`children` [ReadOnlySpan](https://learn.microsoft.com/dotnet/api/system.readonlyspan-1)\<VisualElement\>

The children to add; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Exceptions

 [InvalidOperationException](https://learn.microsoft.com/dotnet/api/system.invalidoperationexception)

A non-null child is added to an element without a [`contentContainer`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-contentContainer.html), such as a [`ListView`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.ListView.html) or a [`TreeView`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.TreeView.html).

### AddChildrenIf\<T\>\(T, bool, params VisualElement?\[\]?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_AddChildrenIf__1___0_System_Boolean_UnityEngine_UIElements_VisualElement___}

Conditionally adds an array of child elements to the [`contentContainer`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-contentContainer.html) of this element.

```csharp
public static T AddChildrenIf<T>(this T element, bool condition, params VisualElement?[]? children) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`children` VisualElement?\[\]?

The children to add; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Exceptions

 [InvalidOperationException](https://learn.microsoft.com/dotnet/api/system.invalidoperationexception)

A non-null child is added to an element without a [`contentContainer`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-contentContainer.html), such as a [`ListView`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.ListView.html) or a [`TreeView`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.TreeView.html).

### AddChildrenIf\<T\>\(T, bool, List\<VisualElement\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_AddChildrenIf__1___0_System_Boolean_System_Collections_Generic_List_UnityEngine_UIElements_VisualElement__}

Conditionally adds a list of child elements to the [`contentContainer`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-contentContainer.html) of this element.

```csharp
public static T AddChildrenIf<T>(this T element, bool condition, List<VisualElement>? children) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`children` [List](https://learn.microsoft.com/dotnet/api/system.collections.generic.list-1)\<VisualElement\>?

The children to add; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Exceptions

 [InvalidOperationException](https://learn.microsoft.com/dotnet/api/system.invalidoperationexception)

A non-null child is added to an element without a [`contentContainer`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-contentContainer.html), such as a [`ListView`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.ListView.html) or a [`TreeView`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.TreeView.html).

### AddChildrenIf\<T\>\(T, bool, IEnumerable\<VisualElement?\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_AddChildrenIf__1___0_System_Boolean_System_Collections_Generic_IEnumerable_UnityEngine_UIElements_VisualElement__}

Conditionally adds an enumerable of child elements to the [`contentContainer`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-contentContainer.html) of this element.

```csharp
public static T AddChildrenIf<T>(this T element, bool condition, IEnumerable<VisualElement?>? children) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`children` [IEnumerable](https://learn.microsoft.com/dotnet/api/system.collections.generic.ienumerable-1)\<VisualElement?\>?

The children to add; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

<code class="paramref">children</code> is copied before the first change, so it may be the live
[`Children`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement.Children.html) of this or another element.

#### Exceptions

 [InvalidOperationException](https://learn.microsoft.com/dotnet/api/system.invalidoperationexception)

A non-null child is added to an element without a [`contentContainer`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-contentContainer.html), such as a [`ListView`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.ListView.html) or a [`TreeView`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.TreeView.html).

### AddChildrenIf\<T\>\(T, bool, ReadOnlySpan\<VisualElement\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_AddChildrenIf__1___0_System_Boolean_System_ReadOnlySpan_UnityEngine_UIElements_VisualElement__}

Conditionally adds a read-only span of child elements to the [`contentContainer`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-contentContainer.html) of this element.

```csharp
public static T AddChildrenIf<T>(this T element, bool condition, ReadOnlySpan<VisualElement> children) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`children` [ReadOnlySpan](https://learn.microsoft.com/dotnet/api/system.readonlyspan-1)\<VisualElement\>

The children to add; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Exceptions

 [InvalidOperationException](https://learn.microsoft.com/dotnet/api/system.invalidoperationexception)

A non-null child is added to an element without a [`contentContainer`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-contentContainer.html), such as a [`ListView`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.ListView.html) or a [`TreeView`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.TreeView.html).

### AddClass\<T\>\(T, string?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_AddClass__1___0_System_String_}

Adds a USS class to the element.

```csharp
public static T AddClass<T>(this T element, string? className) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`className` [string](https://learn.microsoft.com/dotnet/api/system.string)?

The USS class name to add; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> leaves the element unchanged.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### AddClassIf\<T\>\(T, bool, string?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_AddClassIf__1___0_System_Boolean_System_String_}

Conditionally adds a USS class to the element.

```csharp
public static T AddClassIf<T>(this T element, bool condition, string? className) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`className` [string](https://learn.microsoft.com/dotnet/api/system.string)?

The USS class name to add; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> leaves the element unchanged.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### AddClasses\<T\>\(T, params string?\[\]?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_AddClasses__1___0_System_String___}

Adds an array of USS classes to the element.

```csharp
public static T AddClasses<T>(this T element, params string?[]? classNames) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`classNames` [string](https://learn.microsoft.com/dotnet/api/system.string)?\[\]?

The USS class names to add; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### AddClasses\<T\>\(T, List\<string\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_AddClasses__1___0_System_Collections_Generic_List_System_String__}

Adds a list of USS classes to the element.

```csharp
public static T AddClasses<T>(this T element, List<string>? classNames) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`classNames` [List](https://learn.microsoft.com/dotnet/api/system.collections.generic.list-1)\<[string](https://learn.microsoft.com/dotnet/api/system.string)\>?

The USS class names to add; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### AddClasses\<T\>\(T, IEnumerable\<string?\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_AddClasses__1___0_System_Collections_Generic_IEnumerable_System_String__}

Adds an enumerable of USS classes to the element.

```csharp
public static T AddClasses<T>(this T element, IEnumerable<string?>? classNames) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`classNames` [IEnumerable](https://learn.microsoft.com/dotnet/api/system.collections.generic.ienumerable-1)\<[string](https://learn.microsoft.com/dotnet/api/system.string)?\>?

The USS class names to add; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

<code class="paramref">classNames</code> is copied before the first change, so it may read
[`GetClasses`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement.GetClasses.html) of this element, directly or through a LINQ query.

### AddClasses\<T\>\(T, ReadOnlySpan\<string\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_AddClasses__1___0_System_ReadOnlySpan_System_String__}

Adds a read-only span of USS classes to the element.

```csharp
public static T AddClasses<T>(this T element, ReadOnlySpan<string> classNames) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`classNames` [ReadOnlySpan](https://learn.microsoft.com/dotnet/api/system.readonlyspan-1)\<[string](https://learn.microsoft.com/dotnet/api/system.string)\>

The USS class names to add; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### AddClassesIf\<T\>\(T, bool, params string?\[\]?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_AddClassesIf__1___0_System_Boolean_System_String___}

Conditionally adds an array of USS classes to the element.

```csharp
public static T AddClassesIf<T>(this T element, bool condition, params string?[]? classNames) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`classNames` [string](https://learn.microsoft.com/dotnet/api/system.string)?\[\]?

The USS class names to add; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### AddClassesIf\<T\>\(T, bool, List\<string\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_AddClassesIf__1___0_System_Boolean_System_Collections_Generic_List_System_String__}

Conditionally adds a list of USS classes to the element.

```csharp
public static T AddClassesIf<T>(this T element, bool condition, List<string>? classNames) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`classNames` [List](https://learn.microsoft.com/dotnet/api/system.collections.generic.list-1)\<[string](https://learn.microsoft.com/dotnet/api/system.string)\>?

The USS class names to add; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### AddClassesIf\<T\>\(T, bool, IEnumerable\<string?\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_AddClassesIf__1___0_System_Boolean_System_Collections_Generic_IEnumerable_System_String__}

Conditionally adds an enumerable of USS classes to the element.

```csharp
public static T AddClassesIf<T>(this T element, bool condition, IEnumerable<string?>? classNames) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`classNames` [IEnumerable](https://learn.microsoft.com/dotnet/api/system.collections.generic.ienumerable-1)\<[string](https://learn.microsoft.com/dotnet/api/system.string)?\>?

The USS class names to add; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

<code class="paramref">classNames</code> is copied before the first change, so it may read
[`GetClasses`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement.GetClasses.html) of this element, directly or through a LINQ query.

### AddClassesIf\<T\>\(T, bool, ReadOnlySpan\<string\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_AddClassesIf__1___0_System_Boolean_System_ReadOnlySpan_System_String__}

Conditionally adds a read-only span of USS classes to the element.

```csharp
public static T AddClassesIf<T>(this T element, bool condition, ReadOnlySpan<string> classNames) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`classNames` [ReadOnlySpan](https://learn.microsoft.com/dotnet/api/system.readonlyspan-1)\<[string](https://learn.microsoft.com/dotnet/api/system.string)\>

The USS class names to add; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### AddItalicUnityFontStyleAndWeight\<T\>\(T\) {#Aspid_FastTools_UIElements_VisualElementExtensions_AddItalicUnityFontStyleAndWeight__1___0_}

Adds italic to [`unityFontStyleAndWeight`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-unityFontStyleAndWeight.html), preserving any inline bold style.

```csharp
public static T AddItalicUnityFontStyleAndWeight<T>(this T element) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Transitions: [`Normal`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/FontStyle.Normal.html) → [`Italic`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/FontStyle.Italic.html),
[`Bold`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/FontStyle.Bold.html) → [`BoldAndItalic`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/FontStyle.BoldAndItalic.html).
Other values are left unchanged.
Only the inline [`unityFontStyleAndWeight`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-unityFontStyleAndWeight.html) value is read; a bold or italic
style resolved from USS (with no inline value set) reports as [`Normal`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/FontStyle.Normal.html)
and is therefore not preserved.

### AddStyleSheet\<T\>\(T, StyleSheet?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_AddStyleSheet__1___0_UnityEngine_UIElements_StyleSheet_}

Adds a style sheet to [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html).

```csharp
public static T AddStyleSheet<T>(this T element, StyleSheet? styleSheet) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`styleSheet` StyleSheet?

The style sheet to add; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> leaves the element unchanged.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### AddStyleSheetFromResources\<T\>\(T, string\) {#Aspid_FastTools_UIElements_VisualElementExtensions_AddStyleSheetFromResources__1___0_System_String_}

Loads a [`StyleSheet`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.StyleSheet.html) from Resources and adds it to [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html).

```csharp
public static T AddStyleSheetFromResources<T>(this T element, string path) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`path` [string](https://learn.microsoft.com/dotnet/api/system.string)

The Resources-relative path to the style sheet asset.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Logs a warning and leaves the element unchanged when no asset is found at <code class="paramref">path</code>.

### AddStyleSheetFromResourcesIf\<T\>\(T, bool, string\) {#Aspid_FastTools_UIElements_VisualElementExtensions_AddStyleSheetFromResourcesIf__1___0_System_Boolean_System_String_}

Conditionally loads a [`StyleSheet`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.StyleSheet.html) from Resources and adds it to [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html).

```csharp
public static T AddStyleSheetFromResourcesIf<T>(this T element, bool condition, string path) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`path` [string](https://learn.microsoft.com/dotnet/api/system.string)

The Resources-relative path to the style sheet asset.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Logs a warning and leaves the element unchanged when no asset is found at <code class="paramref">path</code>.

### AddStyleSheetIf\<T\>\(T, bool, StyleSheet?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_AddStyleSheetIf__1___0_System_Boolean_UnityEngine_UIElements_StyleSheet_}

Conditionally adds a style sheet to [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html).

```csharp
public static T AddStyleSheetIf<T>(this T element, bool condition, StyleSheet? styleSheet) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`styleSheet` StyleSheet?

The style sheet to add; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> leaves the element unchanged.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### AddStyleSheets\<T\>\(T, params StyleSheet?\[\]?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_AddStyleSheets__1___0_UnityEngine_UIElements_StyleSheet___}

Adds an array of style sheets to [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html).

```csharp
public static T AddStyleSheets<T>(this T element, params StyleSheet?[]? styleSheets) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`styleSheets` StyleSheet?\[\]?

The style sheets to add; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### AddStyleSheets\<T\>\(T, List\<StyleSheet\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_AddStyleSheets__1___0_System_Collections_Generic_List_UnityEngine_UIElements_StyleSheet__}

Adds a list of style sheets to [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html).

```csharp
public static T AddStyleSheets<T>(this T element, List<StyleSheet>? styleSheets) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`styleSheets` [List](https://learn.microsoft.com/dotnet/api/system.collections.generic.list-1)\<StyleSheet\>?

The style sheets to add; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### AddStyleSheets\<T\>\(T, IEnumerable\<StyleSheet?\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_AddStyleSheets__1___0_System_Collections_Generic_IEnumerable_UnityEngine_UIElements_StyleSheet__}

Adds an enumerable of style sheets to [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html).

```csharp
public static T AddStyleSheets<T>(this T element, IEnumerable<StyleSheet?>? styleSheets) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`styleSheets` [IEnumerable](https://learn.microsoft.com/dotnet/api/system.collections.generic.ienumerable-1)\<StyleSheet?\>?

The style sheets to add; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### AddStyleSheets\<T\>\(T, ReadOnlySpan\<StyleSheet\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_AddStyleSheets__1___0_System_ReadOnlySpan_UnityEngine_UIElements_StyleSheet__}

Adds a read-only span of style sheets to [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html).

```csharp
public static T AddStyleSheets<T>(this T element, ReadOnlySpan<StyleSheet> styleSheets) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`styleSheets` [ReadOnlySpan](https://learn.microsoft.com/dotnet/api/system.readonlyspan-1)\<StyleSheet\>

The style sheets to add; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### AddStyleSheetsFromResources\<T\>\(T, params string\[\]?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_AddStyleSheetsFromResources__1___0_System_String___}

Loads style sheets from an array of Resources paths and adds them to [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html).

```csharp
public static T AddStyleSheetsFromResources<T>(this T element, params string[]? paths) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`paths` [string](https://learn.microsoft.com/dotnet/api/system.string)\[\]?

The Resources-relative paths to the style sheet assets.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Logs a warning for each path where no asset is found and skips that path.

### AddStyleSheetsFromResources\<T\>\(T, List\<string\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_AddStyleSheetsFromResources__1___0_System_Collections_Generic_List_System_String__}

Loads style sheets from a list of Resources paths and adds them to [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html).

```csharp
public static T AddStyleSheetsFromResources<T>(this T element, List<string>? paths) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`paths` [List](https://learn.microsoft.com/dotnet/api/system.collections.generic.list-1)\<[string](https://learn.microsoft.com/dotnet/api/system.string)\>?

The Resources-relative paths to the style sheet assets.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Logs a warning for each path where no asset is found and skips that path.

### AddStyleSheetsFromResources\<T\>\(T, IEnumerable\<string\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_AddStyleSheetsFromResources__1___0_System_Collections_Generic_IEnumerable_System_String__}

Loads style sheets from an enumerable of Resources paths and adds them to [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html).

```csharp
public static T AddStyleSheetsFromResources<T>(this T element, IEnumerable<string>? paths) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`paths` [IEnumerable](https://learn.microsoft.com/dotnet/api/system.collections.generic.ienumerable-1)\<[string](https://learn.microsoft.com/dotnet/api/system.string)\>?

The Resources-relative paths to the style sheet assets.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Logs a warning for each path where no asset is found and skips that path.

### AddStyleSheetsFromResources\<T\>\(T, ReadOnlySpan\<string\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_AddStyleSheetsFromResources__1___0_System_ReadOnlySpan_System_String__}

Loads style sheets from a read-only span of Resources paths and adds them to [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html).

```csharp
public static T AddStyleSheetsFromResources<T>(this T element, ReadOnlySpan<string> paths) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`paths` [ReadOnlySpan](https://learn.microsoft.com/dotnet/api/system.readonlyspan-1)\<[string](https://learn.microsoft.com/dotnet/api/system.string)\>

The Resources-relative paths to the style sheet assets.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Logs a warning for each path where no asset is found and skips that path.

### AddStyleSheetsFromResourcesIf\<T\>\(T, bool, params string\[\]?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_AddStyleSheetsFromResourcesIf__1___0_System_Boolean_System_String___}

Conditionally loads style sheets from an array of Resources paths and adds them to [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html).

```csharp
public static T AddStyleSheetsFromResourcesIf<T>(this T element, bool condition, params string[]? paths) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`paths` [string](https://learn.microsoft.com/dotnet/api/system.string)\[\]?

The Resources-relative paths to the style sheet assets.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Logs a warning for each path where no asset is found and skips that path.

### AddStyleSheetsFromResourcesIf\<T\>\(T, bool, List\<string\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_AddStyleSheetsFromResourcesIf__1___0_System_Boolean_System_Collections_Generic_List_System_String__}

Conditionally loads style sheets from a list of Resources paths and adds them to [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html).

```csharp
public static T AddStyleSheetsFromResourcesIf<T>(this T element, bool condition, List<string>? paths) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`paths` [List](https://learn.microsoft.com/dotnet/api/system.collections.generic.list-1)\<[string](https://learn.microsoft.com/dotnet/api/system.string)\>?

The Resources-relative paths to the style sheet assets.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Logs a warning for each path where no asset is found and skips that path.

### AddStyleSheetsFromResourcesIf\<T\>\(T, bool, IEnumerable\<string\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_AddStyleSheetsFromResourcesIf__1___0_System_Boolean_System_Collections_Generic_IEnumerable_System_String__}

Conditionally loads style sheets from an enumerable of Resources paths and adds them to [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html).

```csharp
public static T AddStyleSheetsFromResourcesIf<T>(this T element, bool condition, IEnumerable<string>? paths) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`paths` [IEnumerable](https://learn.microsoft.com/dotnet/api/system.collections.generic.ienumerable-1)\<[string](https://learn.microsoft.com/dotnet/api/system.string)\>?

The Resources-relative paths to the style sheet assets.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Logs a warning for each path where no asset is found and skips that path.

### AddStyleSheetsFromResourcesIf\<T\>\(T, bool, ReadOnlySpan\<string\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_AddStyleSheetsFromResourcesIf__1___0_System_Boolean_System_ReadOnlySpan_System_String__}

Conditionally loads style sheets from a read-only span of Resources paths and adds them to [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html).

```csharp
public static T AddStyleSheetsFromResourcesIf<T>(this T element, bool condition, ReadOnlySpan<string> paths) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`paths` [ReadOnlySpan](https://learn.microsoft.com/dotnet/api/system.readonlyspan-1)\<[string](https://learn.microsoft.com/dotnet/api/system.string)\>

The Resources-relative paths to the style sheet assets.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Logs a warning for each path where no asset is found and skips that path.

### AddStyleSheetsIf\<T\>\(T, bool, params StyleSheet?\[\]?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_AddStyleSheetsIf__1___0_System_Boolean_UnityEngine_UIElements_StyleSheet___}

Conditionally adds an array of style sheets to [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html).

```csharp
public static T AddStyleSheetsIf<T>(this T element, bool condition, params StyleSheet?[]? styleSheets) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`styleSheets` StyleSheet?\[\]?

The style sheets to add; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### AddStyleSheetsIf\<T\>\(T, bool, List\<StyleSheet\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_AddStyleSheetsIf__1___0_System_Boolean_System_Collections_Generic_List_UnityEngine_UIElements_StyleSheet__}

Conditionally adds a list of style sheets to [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html).

```csharp
public static T AddStyleSheetsIf<T>(this T element, bool condition, List<StyleSheet>? styleSheets) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`styleSheets` [List](https://learn.microsoft.com/dotnet/api/system.collections.generic.list-1)\<StyleSheet\>?

The style sheets to add; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### AddStyleSheetsIf\<T\>\(T, bool, IEnumerable\<StyleSheet?\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_AddStyleSheetsIf__1___0_System_Boolean_System_Collections_Generic_IEnumerable_UnityEngine_UIElements_StyleSheet__}

Conditionally adds an enumerable of style sheets to [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html).

```csharp
public static T AddStyleSheetsIf<T>(this T element, bool condition, IEnumerable<StyleSheet?>? styleSheets) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`styleSheets` [IEnumerable](https://learn.microsoft.com/dotnet/api/system.collections.generic.ienumerable-1)\<StyleSheet?\>?

The style sheets to add; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### AddStyleSheetsIf\<T\>\(T, bool, ReadOnlySpan\<StyleSheet\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_AddStyleSheetsIf__1___0_System_Boolean_System_ReadOnlySpan_UnityEngine_UIElements_StyleSheet__}

Conditionally adds a read-only span of style sheets to [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html).

```csharp
public static T AddStyleSheetsIf<T>(this T element, bool condition, ReadOnlySpan<StyleSheet> styleSheets) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`styleSheets` [ReadOnlySpan](https://learn.microsoft.com/dotnet/api/system.readonlyspan-1)\<StyleSheet\>

The style sheets to add; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### ClearChildren\<T\>\(T\) {#Aspid_FastTools_UIElements_VisualElementExtensions_ClearChildren__1___0_}

Removes all children from the element.

```csharp
public static T ClearChildren<T>(this T element) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Does nothing on an element without a [`contentContainer`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-contentContainer.html), such as a [`ListView`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.ListView.html) or a [`TreeView`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.TreeView.html).

### ClearChildrenIf\<T\>\(T, bool\) {#Aspid_FastTools_UIElements_VisualElementExtensions_ClearChildrenIf__1___0_System_Boolean_}

Conditionally removes all children from the element.

```csharp
public static T ClearChildrenIf<T>(this T element, bool condition) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Does nothing on an element without a [`contentContainer`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-contentContainer.html), such as a [`ListView`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.ListView.html) or a [`TreeView`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.TreeView.html).

### ClearClasses\<T\>\(T\) {#Aspid_FastTools_UIElements_VisualElementExtensions_ClearClasses__1___0_}

Removes all USS classes from the element.

```csharp
public static T ClearClasses<T>(this T element) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### ClearClassesIf\<T\>\(T, bool\) {#Aspid_FastTools_UIElements_VisualElementExtensions_ClearClassesIf__1___0_System_Boolean_}

Conditionally removes all USS classes from the element.

```csharp
public static T ClearClassesIf<T>(this T element, bool condition) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### ClearStyleSheets\<T\>\(T\) {#Aspid_FastTools_UIElements_VisualElementExtensions_ClearStyleSheets__1___0_}

Removes all style sheets from [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html).

```csharp
public static T ClearStyleSheets<T>(this T element) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### ClearStyleSheetsIf\<T\>\(T, bool\) {#Aspid_FastTools_UIElements_VisualElementExtensions_ClearStyleSheetsIf__1___0_System_Boolean_}

Conditionally removes all style sheets from [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html).

```csharp
public static T ClearStyleSheetsIf<T>(this T element, bool condition) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### EnableClass\<T\>\(T, string?, bool\) {#Aspid_FastTools_UIElements_VisualElementExtensions_EnableClass__1___0_System_String_System_Boolean_}

Adds or removes the USS class depending on <code class="paramref">enable</code>.

```csharp
public static T EnableClass<T>(this T element, string? className, bool enable) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`className` [string](https://learn.microsoft.com/dotnet/api/system.string)?

The USS class name to enable or disable; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> leaves the element unchanged.

`enable` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the class is added; otherwise, it is removed.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### EnableClassIf\<T\>\(T, bool, string?, bool\) {#Aspid_FastTools_UIElements_VisualElementExtensions_EnableClassIf__1___0_System_Boolean_System_String_System_Boolean_}

Conditionally adds or removes the USS class depending on <code class="paramref">enable</code>.

```csharp
public static T EnableClassIf<T>(this T element, bool condition, string? className, bool enable) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`className` [string](https://learn.microsoft.com/dotnet/api/system.string)?

The USS class name to enable or disable; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> leaves the element unchanged.

`enable` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the class is added; otherwise, it is removed.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### EnableClasses\<T\>\(T, bool, params string?\[\]?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_EnableClasses__1___0_System_Boolean_System_String___}

Adds or removes an array of USS classes depending on <code class="paramref">enable</code>.

```csharp
public static T EnableClasses<T>(this T element, bool enable, params string?[]? classNames) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`enable` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the classes are added; otherwise, they are removed.

`classNames` [string](https://learn.microsoft.com/dotnet/api/system.string)?\[\]?

The USS class names to enable or disable; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### EnableClasses\<T\>\(T, bool, List\<string\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_EnableClasses__1___0_System_Boolean_System_Collections_Generic_List_System_String__}

Adds or removes a list of USS classes depending on <code class="paramref">enable</code>.

```csharp
public static T EnableClasses<T>(this T element, bool enable, List<string>? classNames) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`enable` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the classes are added; otherwise, they are removed.

`classNames` [List](https://learn.microsoft.com/dotnet/api/system.collections.generic.list-1)\<[string](https://learn.microsoft.com/dotnet/api/system.string)\>?

The USS class names to enable or disable; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### EnableClasses\<T\>\(T, bool, IEnumerable\<string?\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_EnableClasses__1___0_System_Boolean_System_Collections_Generic_IEnumerable_System_String__}

Adds or removes an enumerable of USS classes depending on <code class="paramref">enable</code>.

```csharp
public static T EnableClasses<T>(this T element, bool enable, IEnumerable<string?>? classNames) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`enable` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the classes are added; otherwise, they are removed.

`classNames` [IEnumerable](https://learn.microsoft.com/dotnet/api/system.collections.generic.ienumerable-1)\<[string](https://learn.microsoft.com/dotnet/api/system.string)?\>?

The USS class names to enable or disable; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

<code class="paramref">classNames</code> is copied before the first change, so it may read
[`GetClasses`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement.GetClasses.html) of this element, directly or through a LINQ query.

### EnableClasses\<T\>\(T, bool, ReadOnlySpan\<string\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_EnableClasses__1___0_System_Boolean_System_ReadOnlySpan_System_String__}

Adds or removes a read-only span of USS classes depending on <code class="paramref">enable</code>.

```csharp
public static T EnableClasses<T>(this T element, bool enable, ReadOnlySpan<string> classNames) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`enable` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the classes are added; otherwise, they are removed.

`classNames` [ReadOnlySpan](https://learn.microsoft.com/dotnet/api/system.readonlyspan-1)\<[string](https://learn.microsoft.com/dotnet/api/system.string)\>

The USS class names to enable or disable; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### EnableClassesIf\<T\>\(T, bool, bool, params string?\[\]?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_EnableClassesIf__1___0_System_Boolean_System_Boolean_System_String___}

Conditionally adds or removes an array of USS classes depending on <code class="paramref">enable</code>.

```csharp
public static T EnableClassesIf<T>(this T element, bool condition, bool enable, params string?[]? classNames) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`enable` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the classes are added; otherwise, they are removed.

`classNames` [string](https://learn.microsoft.com/dotnet/api/system.string)?\[\]?

The USS class names to enable or disable; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### EnableClassesIf\<T\>\(T, bool, bool, List\<string\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_EnableClassesIf__1___0_System_Boolean_System_Boolean_System_Collections_Generic_List_System_String__}

Conditionally adds or removes a list of USS classes depending on <code class="paramref">enable</code>.

```csharp
public static T EnableClassesIf<T>(this T element, bool condition, bool enable, List<string>? classNames) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`enable` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the classes are added; otherwise, they are removed.

`classNames` [List](https://learn.microsoft.com/dotnet/api/system.collections.generic.list-1)\<[string](https://learn.microsoft.com/dotnet/api/system.string)\>?

The USS class names to enable or disable; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### EnableClassesIf\<T\>\(T, bool, bool, IEnumerable\<string?\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_EnableClassesIf__1___0_System_Boolean_System_Boolean_System_Collections_Generic_IEnumerable_System_String__}

Conditionally adds or removes an enumerable of USS classes depending on <code class="paramref">enable</code>.

```csharp
public static T EnableClassesIf<T>(this T element, bool condition, bool enable, IEnumerable<string?>? classNames) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`enable` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the classes are added; otherwise, they are removed.

`classNames` [IEnumerable](https://learn.microsoft.com/dotnet/api/system.collections.generic.ienumerable-1)\<[string](https://learn.microsoft.com/dotnet/api/system.string)?\>?

The USS class names to enable or disable; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

<code class="paramref">classNames</code> is copied before the first change, so it may read
[`GetClasses`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement.GetClasses.html) of this element, directly or through a LINQ query.

### EnableClassesIf\<T\>\(T, bool, bool, ReadOnlySpan\<string\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_EnableClassesIf__1___0_System_Boolean_System_Boolean_System_ReadOnlySpan_System_String__}

Conditionally adds or removes a read-only span of USS classes depending on <code class="paramref">enable</code>.

```csharp
public static T EnableClassesIf<T>(this T element, bool condition, bool enable, ReadOnlySpan<string> classNames) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`enable` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the classes are added; otherwise, they are removed.

`classNames` [ReadOnlySpan](https://learn.microsoft.com/dotnet/api/system.readonlyspan-1)\<[string](https://learn.microsoft.com/dotnet/api/system.string)\>

The USS class names to enable or disable; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### EnableStyleSheet\<T\>\(T, StyleSheet?, bool\) {#Aspid_FastTools_UIElements_VisualElementExtensions_EnableStyleSheet__1___0_UnityEngine_UIElements_StyleSheet_System_Boolean_}

Adds a style sheet to [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) or removes it, depending on <code class="paramref">enable</code>.

```csharp
public static T EnableStyleSheet<T>(this T element, StyleSheet? styleSheet, bool enable) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`styleSheet` StyleSheet?

The style sheet to add or remove; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> leaves the element unchanged.

`enable` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the style sheet is added; otherwise, it is removed.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### EnableStyleSheetFromResources\<T\>\(T, string, bool\) {#Aspid_FastTools_UIElements_VisualElementExtensions_EnableStyleSheetFromResources__1___0_System_String_System_Boolean_}

Loads a [`StyleSheet`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.StyleSheet.html) from Resources and adds it to [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) or removes it, depending on <code class="paramref">enable</code>.

```csharp
public static T EnableStyleSheetFromResources<T>(this T element, string path, bool enable) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`path` [string](https://learn.microsoft.com/dotnet/api/system.string)

The Resources-relative path to the style sheet asset.

`enable` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the style sheet is added; otherwise, it is removed.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Logs a warning and leaves the element unchanged when no asset is found at <code class="paramref">path</code>.

### EnableStyleSheetFromResourcesIf\<T\>\(T, bool, string, bool\) {#Aspid_FastTools_UIElements_VisualElementExtensions_EnableStyleSheetFromResourcesIf__1___0_System_Boolean_System_String_System_Boolean_}

Conditionally loads a [`StyleSheet`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.StyleSheet.html) from Resources and adds it to [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) or removes it, depending on <code class="paramref">enable</code>.

```csharp
public static T EnableStyleSheetFromResourcesIf<T>(this T element, bool condition, string path, bool enable) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`path` [string](https://learn.microsoft.com/dotnet/api/system.string)

The Resources-relative path to the style sheet asset.

`enable` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the style sheet is added; otherwise, it is removed.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Logs a warning and leaves the element unchanged when no asset is found at <code class="paramref">path</code>.

### EnableStyleSheetIf\<T\>\(T, bool, StyleSheet?, bool\) {#Aspid_FastTools_UIElements_VisualElementExtensions_EnableStyleSheetIf__1___0_System_Boolean_UnityEngine_UIElements_StyleSheet_System_Boolean_}

Conditionally adds a style sheet to [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) or removes it, depending on <code class="paramref">enable</code>.

```csharp
public static T EnableStyleSheetIf<T>(this T element, bool condition, StyleSheet? styleSheet, bool enable) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`styleSheet` StyleSheet?

The style sheet to add or remove; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> leaves the element unchanged.

`enable` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the style sheet is added; otherwise, it is removed.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### EnableStyleSheets\<T\>\(T, bool, params StyleSheet?\[\]?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_EnableStyleSheets__1___0_System_Boolean_UnityEngine_UIElements_StyleSheet___}

Adds an array of style sheets to [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) or removes them, depending on <code class="paramref">enable</code>.

```csharp
public static T EnableStyleSheets<T>(this T element, bool enable, params StyleSheet?[]? styleSheets) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`enable` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the style sheets are added; otherwise, they are removed.

`styleSheets` StyleSheet?\[\]?

The style sheets to add or remove; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### EnableStyleSheets\<T\>\(T, bool, List\<StyleSheet\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_EnableStyleSheets__1___0_System_Boolean_System_Collections_Generic_List_UnityEngine_UIElements_StyleSheet__}

Adds a list of style sheets to [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) or removes them, depending on <code class="paramref">enable</code>.

```csharp
public static T EnableStyleSheets<T>(this T element, bool enable, List<StyleSheet>? styleSheets) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`enable` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the style sheets are added; otherwise, they are removed.

`styleSheets` [List](https://learn.microsoft.com/dotnet/api/system.collections.generic.list-1)\<StyleSheet\>?

The style sheets to add or remove; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### EnableStyleSheets\<T\>\(T, bool, IEnumerable\<StyleSheet?\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_EnableStyleSheets__1___0_System_Boolean_System_Collections_Generic_IEnumerable_UnityEngine_UIElements_StyleSheet__}

Adds an enumerable of style sheets to [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) or removes them, depending on <code class="paramref">enable</code>.

```csharp
public static T EnableStyleSheets<T>(this T element, bool enable, IEnumerable<StyleSheet?>? styleSheets) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`enable` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the style sheets are added; otherwise, they are removed.

`styleSheets` [IEnumerable](https://learn.microsoft.com/dotnet/api/system.collections.generic.ienumerable-1)\<StyleSheet?\>?

The style sheets to add or remove; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### EnableStyleSheets\<T\>\(T, bool, ReadOnlySpan\<StyleSheet\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_EnableStyleSheets__1___0_System_Boolean_System_ReadOnlySpan_UnityEngine_UIElements_StyleSheet__}

Adds a read-only span of style sheets to [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) or removes them, depending on <code class="paramref">enable</code>.

```csharp
public static T EnableStyleSheets<T>(this T element, bool enable, ReadOnlySpan<StyleSheet> styleSheets) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`enable` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the style sheets are added; otherwise, they are removed.

`styleSheets` [ReadOnlySpan](https://learn.microsoft.com/dotnet/api/system.readonlyspan-1)\<StyleSheet\>

The style sheets to add or remove; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### EnableStyleSheetsFromResources\<T\>\(T, bool, params string\[\]?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_EnableStyleSheetsFromResources__1___0_System_Boolean_System_String___}

Loads style sheets from an array of Resources paths and adds them to [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) or removes them, depending on <code class="paramref">enable</code>.

```csharp
public static T EnableStyleSheetsFromResources<T>(this T element, bool enable, params string[]? paths) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`enable` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the style sheets are added; otherwise, they are removed.

`paths` [string](https://learn.microsoft.com/dotnet/api/system.string)\[\]?

The Resources-relative paths to the style sheet assets.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Logs a warning for each path where no asset is found and skips that path.

### EnableStyleSheetsFromResources\<T\>\(T, bool, List\<string\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_EnableStyleSheetsFromResources__1___0_System_Boolean_System_Collections_Generic_List_System_String__}

Loads style sheets from a list of Resources paths and adds them to [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) or removes them, depending on <code class="paramref">enable</code>.

```csharp
public static T EnableStyleSheetsFromResources<T>(this T element, bool enable, List<string>? paths) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`enable` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the style sheets are added; otherwise, they are removed.

`paths` [List](https://learn.microsoft.com/dotnet/api/system.collections.generic.list-1)\<[string](https://learn.microsoft.com/dotnet/api/system.string)\>?

The Resources-relative paths to the style sheet assets.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Logs a warning for each path where no asset is found and skips that path.

### EnableStyleSheetsFromResources\<T\>\(T, bool, IEnumerable\<string\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_EnableStyleSheetsFromResources__1___0_System_Boolean_System_Collections_Generic_IEnumerable_System_String__}

Loads style sheets from an enumerable of Resources paths and adds them to [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) or removes them, depending on <code class="paramref">enable</code>.

```csharp
public static T EnableStyleSheetsFromResources<T>(this T element, bool enable, IEnumerable<string>? paths) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`enable` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the style sheets are added; otherwise, they are removed.

`paths` [IEnumerable](https://learn.microsoft.com/dotnet/api/system.collections.generic.ienumerable-1)\<[string](https://learn.microsoft.com/dotnet/api/system.string)\>?

The Resources-relative paths to the style sheet assets.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Logs a warning for each path where no asset is found and skips that path.

### EnableStyleSheetsFromResources\<T\>\(T, bool, ReadOnlySpan\<string\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_EnableStyleSheetsFromResources__1___0_System_Boolean_System_ReadOnlySpan_System_String__}

Loads style sheets from a read-only span of Resources paths and adds them to [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) or removes them, depending on <code class="paramref">enable</code>.

```csharp
public static T EnableStyleSheetsFromResources<T>(this T element, bool enable, ReadOnlySpan<string> paths) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`enable` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the style sheets are added; otherwise, they are removed.

`paths` [ReadOnlySpan](https://learn.microsoft.com/dotnet/api/system.readonlyspan-1)\<[string](https://learn.microsoft.com/dotnet/api/system.string)\>

The Resources-relative paths to the style sheet assets.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Logs a warning for each path where no asset is found and skips that path.

### EnableStyleSheetsFromResourcesIf\<T\>\(T, bool, bool, params string\[\]?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_EnableStyleSheetsFromResourcesIf__1___0_System_Boolean_System_Boolean_System_String___}

Conditionally loads style sheets from an array of Resources paths and adds them to [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) or removes them, depending on <code class="paramref">enable</code>.

```csharp
public static T EnableStyleSheetsFromResourcesIf<T>(this T element, bool condition, bool enable, params string[]? paths) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`enable` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the style sheets are added; otherwise, they are removed.

`paths` [string](https://learn.microsoft.com/dotnet/api/system.string)\[\]?

The Resources-relative paths to the style sheet assets.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Logs a warning for each path where no asset is found and skips that path.

### EnableStyleSheetsFromResourcesIf\<T\>\(T, bool, bool, List\<string\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_EnableStyleSheetsFromResourcesIf__1___0_System_Boolean_System_Boolean_System_Collections_Generic_List_System_String__}

Conditionally loads style sheets from a list of Resources paths and adds them to [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) or removes them, depending on <code class="paramref">enable</code>.

```csharp
public static T EnableStyleSheetsFromResourcesIf<T>(this T element, bool condition, bool enable, List<string>? paths) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`enable` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the style sheets are added; otherwise, they are removed.

`paths` [List](https://learn.microsoft.com/dotnet/api/system.collections.generic.list-1)\<[string](https://learn.microsoft.com/dotnet/api/system.string)\>?

The Resources-relative paths to the style sheet assets.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Logs a warning for each path where no asset is found and skips that path.

### EnableStyleSheetsFromResourcesIf\<T\>\(T, bool, bool, IEnumerable\<string\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_EnableStyleSheetsFromResourcesIf__1___0_System_Boolean_System_Boolean_System_Collections_Generic_IEnumerable_System_String__}

Conditionally loads style sheets from an enumerable of Resources paths and adds them to [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) or removes them, depending on <code class="paramref">enable</code>.

```csharp
public static T EnableStyleSheetsFromResourcesIf<T>(this T element, bool condition, bool enable, IEnumerable<string>? paths) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`enable` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the style sheets are added; otherwise, they are removed.

`paths` [IEnumerable](https://learn.microsoft.com/dotnet/api/system.collections.generic.ienumerable-1)\<[string](https://learn.microsoft.com/dotnet/api/system.string)\>?

The Resources-relative paths to the style sheet assets.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Logs a warning for each path where no asset is found and skips that path.

### EnableStyleSheetsFromResourcesIf\<T\>\(T, bool, bool, ReadOnlySpan\<string\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_EnableStyleSheetsFromResourcesIf__1___0_System_Boolean_System_Boolean_System_ReadOnlySpan_System_String__}

Conditionally loads style sheets from a read-only span of Resources paths and adds them to [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) or removes them, depending on <code class="paramref">enable</code>.

```csharp
public static T EnableStyleSheetsFromResourcesIf<T>(this T element, bool condition, bool enable, ReadOnlySpan<string> paths) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`enable` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the style sheets are added; otherwise, they are removed.

`paths` [ReadOnlySpan](https://learn.microsoft.com/dotnet/api/system.readonlyspan-1)\<[string](https://learn.microsoft.com/dotnet/api/system.string)\>

The Resources-relative paths to the style sheet assets.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Logs a warning for each path where no asset is found and skips that path.

### EnableStyleSheetsIf\<T\>\(T, bool, bool, params StyleSheet?\[\]?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_EnableStyleSheetsIf__1___0_System_Boolean_System_Boolean_UnityEngine_UIElements_StyleSheet___}

Conditionally adds an array of style sheets to [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) or removes them, depending on <code class="paramref">enable</code>.

```csharp
public static T EnableStyleSheetsIf<T>(this T element, bool condition, bool enable, params StyleSheet?[]? styleSheets) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`enable` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the style sheets are added; otherwise, they are removed.

`styleSheets` StyleSheet?\[\]?

The style sheets to add or remove; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### EnableStyleSheetsIf\<T\>\(T, bool, bool, List\<StyleSheet\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_EnableStyleSheetsIf__1___0_System_Boolean_System_Boolean_System_Collections_Generic_List_UnityEngine_UIElements_StyleSheet__}

Conditionally adds a list of style sheets to [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) or removes them, depending on <code class="paramref">enable</code>.

```csharp
public static T EnableStyleSheetsIf<T>(this T element, bool condition, bool enable, List<StyleSheet>? styleSheets) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`enable` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the style sheets are added; otherwise, they are removed.

`styleSheets` [List](https://learn.microsoft.com/dotnet/api/system.collections.generic.list-1)\<StyleSheet\>?

The style sheets to add or remove; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### EnableStyleSheetsIf\<T\>\(T, bool, bool, IEnumerable\<StyleSheet?\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_EnableStyleSheetsIf__1___0_System_Boolean_System_Boolean_System_Collections_Generic_IEnumerable_UnityEngine_UIElements_StyleSheet__}

Conditionally adds an enumerable of style sheets to [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) or removes them, depending on <code class="paramref">enable</code>.

```csharp
public static T EnableStyleSheetsIf<T>(this T element, bool condition, bool enable, IEnumerable<StyleSheet?>? styleSheets) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`enable` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the style sheets are added; otherwise, they are removed.

`styleSheets` [IEnumerable](https://learn.microsoft.com/dotnet/api/system.collections.generic.ienumerable-1)\<StyleSheet?\>?

The style sheets to add or remove; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### EnableStyleSheetsIf\<T\>\(T, bool, bool, ReadOnlySpan\<StyleSheet\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_EnableStyleSheetsIf__1___0_System_Boolean_System_Boolean_System_ReadOnlySpan_UnityEngine_UIElements_StyleSheet__}

Conditionally adds a read-only span of style sheets to [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) or removes them, depending on <code class="paramref">enable</code>.

```csharp
public static T EnableStyleSheetsIf<T>(this T element, bool condition, bool enable, ReadOnlySpan<StyleSheet> styleSheets) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`enable` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the style sheets are added; otherwise, they are removed.

`styleSheets` [ReadOnlySpan](https://learn.microsoft.com/dotnet/api/system.readonlyspan-1)\<StyleSheet\>

The style sheets to add or remove; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### InsertChild\<T\>\(T, int, VisualElement?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_InsertChild__1___0_System_Int32_UnityEngine_UIElements_VisualElement_}

Inserts a child element at the specified index in the [`contentContainer`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-contentContainer.html) of this element.

```csharp
public static T InsertChild<T>(this T element, int index, VisualElement? child) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`index` [int](https://learn.microsoft.com/dotnet/api/system.int32)

The index at which to insert the child.

`child` VisualElement?

The child element to insert; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> leaves the element unchanged.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Does nothing on an element without a [`contentContainer`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-contentContainer.html), such as a [`ListView`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.ListView.html) or a [`TreeView`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.TreeView.html).

### InsertChildIf\<T\>\(T, bool, int, VisualElement?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_InsertChildIf__1___0_System_Boolean_System_Int32_UnityEngine_UIElements_VisualElement_}

Conditionally inserts a child element at the specified index in the [`contentContainer`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-contentContainer.html) of this element.

```csharp
public static T InsertChildIf<T>(this T element, bool condition, int index, VisualElement? child) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`index` [int](https://learn.microsoft.com/dotnet/api/system.int32)

The index at which to insert the child.

`child` VisualElement?

The child element to insert; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> leaves the element unchanged.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Does nothing on an element without a [`contentContainer`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-contentContainer.html), such as a [`ListView`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.ListView.html) or a [`TreeView`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.TreeView.html).

### InsertChildren\<T\>\(T, int, params VisualElement?\[\]?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_InsertChildren__1___0_System_Int32_UnityEngine_UIElements_VisualElement___}

Inserts an array of child elements starting at the specified index in the [`contentContainer`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-contentContainer.html) of this element.

```csharp
public static T InsertChildren<T>(this T element, int index, params VisualElement?[]? children) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`index` [int](https://learn.microsoft.com/dotnet/api/system.int32)

The index at which to start inserting children.

`children` VisualElement?\[\]?

The children to insert; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Does nothing on an element without a [`contentContainer`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-contentContainer.html), such as a [`ListView`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.ListView.html) or a [`TreeView`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.TreeView.html).

### InsertChildren\<T\>\(T, int, List\<VisualElement\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_InsertChildren__1___0_System_Int32_System_Collections_Generic_List_UnityEngine_UIElements_VisualElement__}

Inserts a list of child elements starting at the specified index in the [`contentContainer`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-contentContainer.html) of this element.

```csharp
public static T InsertChildren<T>(this T element, int index, List<VisualElement>? children) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`index` [int](https://learn.microsoft.com/dotnet/api/system.int32)

The index at which to start inserting children.

`children` [List](https://learn.microsoft.com/dotnet/api/system.collections.generic.list-1)\<VisualElement\>?

The children to insert; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Does nothing on an element without a [`contentContainer`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-contentContainer.html), such as a [`ListView`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.ListView.html) or a [`TreeView`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.TreeView.html).

### InsertChildren\<T\>\(T, int, IEnumerable\<VisualElement?\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_InsertChildren__1___0_System_Int32_System_Collections_Generic_IEnumerable_UnityEngine_UIElements_VisualElement__}

Inserts an enumerable of child elements starting at the specified index in the [`contentContainer`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-contentContainer.html) of this element.

```csharp
public static T InsertChildren<T>(this T element, int index, IEnumerable<VisualElement?>? children) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`index` [int](https://learn.microsoft.com/dotnet/api/system.int32)

The index at which to start inserting children.

`children` [IEnumerable](https://learn.microsoft.com/dotnet/api/system.collections.generic.ienumerable-1)\<VisualElement?\>?

The children to insert; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

<p><code class="paramref">children</code> is copied before the first change, so it may be the live [`Children`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement.Children.html) of another element.</p>
<p>Does nothing on an element without a [`contentContainer`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-contentContainer.html), such as a [`ListView`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.ListView.html) or a [`TreeView`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.TreeView.html).</p>

### InsertChildren\<T\>\(T, int, ReadOnlySpan\<VisualElement\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_InsertChildren__1___0_System_Int32_System_ReadOnlySpan_UnityEngine_UIElements_VisualElement__}

Inserts a read-only span of child elements starting at the specified index in the [`contentContainer`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-contentContainer.html) of this element.

```csharp
public static T InsertChildren<T>(this T element, int index, ReadOnlySpan<VisualElement> children) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`index` [int](https://learn.microsoft.com/dotnet/api/system.int32)

The index at which to start inserting children.

`children` [ReadOnlySpan](https://learn.microsoft.com/dotnet/api/system.readonlyspan-1)\<VisualElement\>

The children to insert; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Does nothing on an element without a [`contentContainer`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-contentContainer.html), such as a [`ListView`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.ListView.html) or a [`TreeView`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.TreeView.html).

### InsertChildrenIf\<T\>\(T, bool, int, params VisualElement?\[\]?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_InsertChildrenIf__1___0_System_Boolean_System_Int32_UnityEngine_UIElements_VisualElement___}

Conditionally inserts an array of child elements starting at the specified index in the [`contentContainer`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-contentContainer.html) of this element.

```csharp
public static T InsertChildrenIf<T>(this T element, bool condition, int index, params VisualElement?[]? children) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`index` [int](https://learn.microsoft.com/dotnet/api/system.int32)

The index at which to start inserting children.

`children` VisualElement?\[\]?

The children to insert; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Does nothing on an element without a [`contentContainer`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-contentContainer.html), such as a [`ListView`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.ListView.html) or a [`TreeView`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.TreeView.html).

### InsertChildrenIf\<T\>\(T, bool, int, List\<VisualElement\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_InsertChildrenIf__1___0_System_Boolean_System_Int32_System_Collections_Generic_List_UnityEngine_UIElements_VisualElement__}

Conditionally inserts a list of child elements starting at the specified index in the [`contentContainer`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-contentContainer.html) of this element.

```csharp
public static T InsertChildrenIf<T>(this T element, bool condition, int index, List<VisualElement>? children) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`index` [int](https://learn.microsoft.com/dotnet/api/system.int32)

The index at which to start inserting children.

`children` [List](https://learn.microsoft.com/dotnet/api/system.collections.generic.list-1)\<VisualElement\>?

The children to insert; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Does nothing on an element without a [`contentContainer`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-contentContainer.html), such as a [`ListView`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.ListView.html) or a [`TreeView`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.TreeView.html).

### InsertChildrenIf\<T\>\(T, bool, int, IEnumerable\<VisualElement?\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_InsertChildrenIf__1___0_System_Boolean_System_Int32_System_Collections_Generic_IEnumerable_UnityEngine_UIElements_VisualElement__}

Conditionally inserts an enumerable of child elements starting at the specified index in the [`contentContainer`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-contentContainer.html) of this element.

```csharp
public static T InsertChildrenIf<T>(this T element, bool condition, int index, IEnumerable<VisualElement?>? children) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`index` [int](https://learn.microsoft.com/dotnet/api/system.int32)

The index at which to start inserting children.

`children` [IEnumerable](https://learn.microsoft.com/dotnet/api/system.collections.generic.ienumerable-1)\<VisualElement?\>?

The children to insert; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

<p><code class="paramref">children</code> is copied before the first change, so it may be the live [`Children`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement.Children.html) of another element.</p>
<p>Does nothing on an element without a [`contentContainer`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-contentContainer.html), such as a [`ListView`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.ListView.html) or a [`TreeView`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.TreeView.html).</p>

### InsertChildrenIf\<T\>\(T, bool, int, ReadOnlySpan\<VisualElement\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_InsertChildrenIf__1___0_System_Boolean_System_Int32_System_ReadOnlySpan_UnityEngine_UIElements_VisualElement__}

Conditionally inserts a read-only span of child elements starting at the specified index in the [`contentContainer`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-contentContainer.html) of this element.

```csharp
public static T InsertChildrenIf<T>(this T element, bool condition, int index, ReadOnlySpan<VisualElement> children) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`index` [int](https://learn.microsoft.com/dotnet/api/system.int32)

The index at which to start inserting children.

`children` [ReadOnlySpan](https://learn.microsoft.com/dotnet/api/system.readonlyspan-1)\<VisualElement\>

The children to insert; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Does nothing on an element without a [`contentContainer`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-contentContainer.html), such as a [`ListView`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.ListView.html) or a [`TreeView`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.TreeView.html).

### InsertStyleSheet\<T\>\(T, int, StyleSheet?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_InsertStyleSheet__1___0_System_Int32_UnityEngine_UIElements_StyleSheet_}

Inserts a style sheet into [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) at the specified index.

```csharp
public static T InsertStyleSheet<T>(this T element, int index, StyleSheet? styleSheet) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`index` [int](https://learn.microsoft.com/dotnet/api/system.int32)

The index at which to insert the style sheet.

`styleSheet` StyleSheet?

The style sheet to insert; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> leaves the element unchanged.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

A style sheet that [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) already holds keeps its position.

### InsertStyleSheetFromResources\<T\>\(T, int, string\) {#Aspid_FastTools_UIElements_VisualElementExtensions_InsertStyleSheetFromResources__1___0_System_Int32_System_String_}

Loads a [`StyleSheet`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.StyleSheet.html) from Resources and inserts it into [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) at the specified index.

```csharp
public static T InsertStyleSheetFromResources<T>(this T element, int index, string path) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`index` [int](https://learn.microsoft.com/dotnet/api/system.int32)

The index at which to insert the style sheet.

`path` [string](https://learn.microsoft.com/dotnet/api/system.string)

The Resources-relative path to the style sheet asset.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

<p>Logs a warning and leaves the element unchanged when no asset is found at <code class="paramref">path</code>.</p>
<p>A style sheet that [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) already holds keeps its position.</p>

### InsertStyleSheetFromResourcesIf\<T\>\(T, bool, int, string\) {#Aspid_FastTools_UIElements_VisualElementExtensions_InsertStyleSheetFromResourcesIf__1___0_System_Boolean_System_Int32_System_String_}

Conditionally loads a [`StyleSheet`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.StyleSheet.html) from Resources and inserts it into [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) at the specified index.

```csharp
public static T InsertStyleSheetFromResourcesIf<T>(this T element, bool condition, int index, string path) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`index` [int](https://learn.microsoft.com/dotnet/api/system.int32)

The index at which to insert the style sheet.

`path` [string](https://learn.microsoft.com/dotnet/api/system.string)

The Resources-relative path to the style sheet asset.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

<p>Logs a warning and leaves the element unchanged when no asset is found at <code class="paramref">path</code>.</p>
<p>A style sheet that [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) already holds keeps its position.</p>

### InsertStyleSheetIf\<T\>\(T, bool, int, StyleSheet?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_InsertStyleSheetIf__1___0_System_Boolean_System_Int32_UnityEngine_UIElements_StyleSheet_}

Conditionally inserts a style sheet into [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) at the specified index.

```csharp
public static T InsertStyleSheetIf<T>(this T element, bool condition, int index, StyleSheet? styleSheet) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`index` [int](https://learn.microsoft.com/dotnet/api/system.int32)

The index at which to insert the style sheet.

`styleSheet` StyleSheet?

The style sheet to insert; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> leaves the element unchanged.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

A style sheet that [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) already holds keeps its position.

### InsertStyleSheets\<T\>\(T, int, params StyleSheet?\[\]?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_InsertStyleSheets__1___0_System_Int32_UnityEngine_UIElements_StyleSheet___}

Inserts an array of style sheets into [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) starting at the specified index.

```csharp
public static T InsertStyleSheets<T>(this T element, int index, params StyleSheet?[]? styleSheets) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`index` [int](https://learn.microsoft.com/dotnet/api/system.int32)

The index at which to start inserting style sheets.

`styleSheets` StyleSheet?\[\]?

The style sheets to insert; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Style sheets are inserted in order; a style sheet that [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) already holds keeps its position.

### InsertStyleSheets\<T\>\(T, int, List\<StyleSheet\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_InsertStyleSheets__1___0_System_Int32_System_Collections_Generic_List_UnityEngine_UIElements_StyleSheet__}

Inserts a list of style sheets into [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) starting at the specified index.

```csharp
public static T InsertStyleSheets<T>(this T element, int index, List<StyleSheet>? styleSheets) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`index` [int](https://learn.microsoft.com/dotnet/api/system.int32)

The index at which to start inserting style sheets.

`styleSheets` [List](https://learn.microsoft.com/dotnet/api/system.collections.generic.list-1)\<StyleSheet\>?

The style sheets to insert; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Style sheets are inserted in order; a style sheet that [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) already holds keeps its position.

### InsertStyleSheets\<T\>\(T, int, IEnumerable\<StyleSheet?\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_InsertStyleSheets__1___0_System_Int32_System_Collections_Generic_IEnumerable_UnityEngine_UIElements_StyleSheet__}

Inserts an enumerable of style sheets into [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) starting at the specified index.

```csharp
public static T InsertStyleSheets<T>(this T element, int index, IEnumerable<StyleSheet?>? styleSheets) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`index` [int](https://learn.microsoft.com/dotnet/api/system.int32)

The index at which to start inserting style sheets.

`styleSheets` [IEnumerable](https://learn.microsoft.com/dotnet/api/system.collections.generic.ienumerable-1)\<StyleSheet?\>?

The style sheets to insert; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Style sheets are inserted in order; a style sheet that [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) already holds keeps its position.

### InsertStyleSheets\<T\>\(T, int, ReadOnlySpan\<StyleSheet\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_InsertStyleSheets__1___0_System_Int32_System_ReadOnlySpan_UnityEngine_UIElements_StyleSheet__}

Inserts a read-only span of style sheets into [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) starting at the specified index.

```csharp
public static T InsertStyleSheets<T>(this T element, int index, ReadOnlySpan<StyleSheet> styleSheets) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`index` [int](https://learn.microsoft.com/dotnet/api/system.int32)

The index at which to start inserting style sheets.

`styleSheets` [ReadOnlySpan](https://learn.microsoft.com/dotnet/api/system.readonlyspan-1)\<StyleSheet\>

The style sheets to insert; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Style sheets are inserted in order; a style sheet that [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) already holds keeps its position.

### InsertStyleSheetsFromResources\<T\>\(T, int, params string\[\]?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_InsertStyleSheetsFromResources__1___0_System_Int32_System_String___}

Loads style sheets from an array of Resources paths and inserts them into [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) starting at the specified index.

```csharp
public static T InsertStyleSheetsFromResources<T>(this T element, int index, params string[]? paths) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`index` [int](https://learn.microsoft.com/dotnet/api/system.int32)

The index at which to start inserting style sheets.

`paths` [string](https://learn.microsoft.com/dotnet/api/system.string)\[\]?

The Resources-relative paths to the style sheet assets.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

<p>Logs a warning for each path where no asset is found and skips that path.</p>
<p>Style sheets are inserted in order; a style sheet that [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) already holds keeps its position.</p>

### InsertStyleSheetsFromResources\<T\>\(T, int, List\<string\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_InsertStyleSheetsFromResources__1___0_System_Int32_System_Collections_Generic_List_System_String__}

Loads style sheets from a list of Resources paths and inserts them into [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) starting at the specified index.

```csharp
public static T InsertStyleSheetsFromResources<T>(this T element, int index, List<string>? paths) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`index` [int](https://learn.microsoft.com/dotnet/api/system.int32)

The index at which to start inserting style sheets.

`paths` [List](https://learn.microsoft.com/dotnet/api/system.collections.generic.list-1)\<[string](https://learn.microsoft.com/dotnet/api/system.string)\>?

The Resources-relative paths to the style sheet assets.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

<p>Logs a warning for each path where no asset is found and skips that path.</p>
<p>Style sheets are inserted in order; a style sheet that [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) already holds keeps its position.</p>

### InsertStyleSheetsFromResources\<T\>\(T, int, IEnumerable\<string\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_InsertStyleSheetsFromResources__1___0_System_Int32_System_Collections_Generic_IEnumerable_System_String__}

Loads style sheets from an enumerable of Resources paths and inserts them into [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) starting at the specified index.

```csharp
public static T InsertStyleSheetsFromResources<T>(this T element, int index, IEnumerable<string>? paths) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`index` [int](https://learn.microsoft.com/dotnet/api/system.int32)

The index at which to start inserting style sheets.

`paths` [IEnumerable](https://learn.microsoft.com/dotnet/api/system.collections.generic.ienumerable-1)\<[string](https://learn.microsoft.com/dotnet/api/system.string)\>?

The Resources-relative paths to the style sheet assets.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

<p>Logs a warning for each path where no asset is found and skips that path.</p>
<p>Style sheets are inserted in order; a style sheet that [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) already holds keeps its position.</p>

### InsertStyleSheetsFromResources\<T\>\(T, int, ReadOnlySpan\<string\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_InsertStyleSheetsFromResources__1___0_System_Int32_System_ReadOnlySpan_System_String__}

Loads style sheets from a read-only span of Resources paths and inserts them into [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) starting at the specified index.

```csharp
public static T InsertStyleSheetsFromResources<T>(this T element, int index, ReadOnlySpan<string> paths) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`index` [int](https://learn.microsoft.com/dotnet/api/system.int32)

The index at which to start inserting style sheets.

`paths` [ReadOnlySpan](https://learn.microsoft.com/dotnet/api/system.readonlyspan-1)\<[string](https://learn.microsoft.com/dotnet/api/system.string)\>

The Resources-relative paths to the style sheet assets.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

<p>Logs a warning for each path where no asset is found and skips that path.</p>
<p>Style sheets are inserted in order; a style sheet that [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) already holds keeps its position.</p>

### InsertStyleSheetsFromResourcesIf\<T\>\(T, bool, int, params string\[\]?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_InsertStyleSheetsFromResourcesIf__1___0_System_Boolean_System_Int32_System_String___}

Conditionally loads style sheets from an array of Resources paths and inserts them into [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) starting at the specified index.

```csharp
public static T InsertStyleSheetsFromResourcesIf<T>(this T element, bool condition, int index, params string[]? paths) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`index` [int](https://learn.microsoft.com/dotnet/api/system.int32)

The index at which to start inserting style sheets.

`paths` [string](https://learn.microsoft.com/dotnet/api/system.string)\[\]?

The Resources-relative paths to the style sheet assets.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

<p>Logs a warning for each path where no asset is found and skips that path.</p>
<p>Style sheets are inserted in order; a style sheet that [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) already holds keeps its position.</p>

### InsertStyleSheetsFromResourcesIf\<T\>\(T, bool, int, List\<string\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_InsertStyleSheetsFromResourcesIf__1___0_System_Boolean_System_Int32_System_Collections_Generic_List_System_String__}

Conditionally loads style sheets from a list of Resources paths and inserts them into [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) starting at the specified index.

```csharp
public static T InsertStyleSheetsFromResourcesIf<T>(this T element, bool condition, int index, List<string>? paths) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`index` [int](https://learn.microsoft.com/dotnet/api/system.int32)

The index at which to start inserting style sheets.

`paths` [List](https://learn.microsoft.com/dotnet/api/system.collections.generic.list-1)\<[string](https://learn.microsoft.com/dotnet/api/system.string)\>?

The Resources-relative paths to the style sheet assets.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

<p>Logs a warning for each path where no asset is found and skips that path.</p>
<p>Style sheets are inserted in order; a style sheet that [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) already holds keeps its position.</p>

### InsertStyleSheetsFromResourcesIf\<T\>\(T, bool, int, IEnumerable\<string\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_InsertStyleSheetsFromResourcesIf__1___0_System_Boolean_System_Int32_System_Collections_Generic_IEnumerable_System_String__}

Conditionally loads style sheets from an enumerable of Resources paths and inserts them into [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) starting at the specified index.

```csharp
public static T InsertStyleSheetsFromResourcesIf<T>(this T element, bool condition, int index, IEnumerable<string>? paths) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`index` [int](https://learn.microsoft.com/dotnet/api/system.int32)

The index at which to start inserting style sheets.

`paths` [IEnumerable](https://learn.microsoft.com/dotnet/api/system.collections.generic.ienumerable-1)\<[string](https://learn.microsoft.com/dotnet/api/system.string)\>?

The Resources-relative paths to the style sheet assets.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

<p>Logs a warning for each path where no asset is found and skips that path.</p>
<p>Style sheets are inserted in order; a style sheet that [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) already holds keeps its position.</p>

### InsertStyleSheetsFromResourcesIf\<T\>\(T, bool, int, ReadOnlySpan\<string\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_InsertStyleSheetsFromResourcesIf__1___0_System_Boolean_System_Int32_System_ReadOnlySpan_System_String__}

Conditionally loads style sheets from a read-only span of Resources paths and inserts them into [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) starting at the specified index.

```csharp
public static T InsertStyleSheetsFromResourcesIf<T>(this T element, bool condition, int index, ReadOnlySpan<string> paths) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`index` [int](https://learn.microsoft.com/dotnet/api/system.int32)

The index at which to start inserting style sheets.

`paths` [ReadOnlySpan](https://learn.microsoft.com/dotnet/api/system.readonlyspan-1)\<[string](https://learn.microsoft.com/dotnet/api/system.string)\>

The Resources-relative paths to the style sheet assets.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

<p>Logs a warning for each path where no asset is found and skips that path.</p>
<p>Style sheets are inserted in order; a style sheet that [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) already holds keeps its position.</p>

### InsertStyleSheetsIf\<T\>\(T, bool, int, params StyleSheet?\[\]?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_InsertStyleSheetsIf__1___0_System_Boolean_System_Int32_UnityEngine_UIElements_StyleSheet___}

Conditionally inserts an array of style sheets into [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) starting at the specified index.

```csharp
public static T InsertStyleSheetsIf<T>(this T element, bool condition, int index, params StyleSheet?[]? styleSheets) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`index` [int](https://learn.microsoft.com/dotnet/api/system.int32)

The index at which to start inserting style sheets.

`styleSheets` StyleSheet?\[\]?

The style sheets to insert; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Style sheets are inserted in order; a style sheet that [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) already holds keeps its position.

### InsertStyleSheetsIf\<T\>\(T, bool, int, List\<StyleSheet\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_InsertStyleSheetsIf__1___0_System_Boolean_System_Int32_System_Collections_Generic_List_UnityEngine_UIElements_StyleSheet__}

Conditionally inserts a list of style sheets into [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) starting at the specified index.

```csharp
public static T InsertStyleSheetsIf<T>(this T element, bool condition, int index, List<StyleSheet>? styleSheets) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`index` [int](https://learn.microsoft.com/dotnet/api/system.int32)

The index at which to start inserting style sheets.

`styleSheets` [List](https://learn.microsoft.com/dotnet/api/system.collections.generic.list-1)\<StyleSheet\>?

The style sheets to insert; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Style sheets are inserted in order; a style sheet that [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) already holds keeps its position.

### InsertStyleSheetsIf\<T\>\(T, bool, int, IEnumerable\<StyleSheet?\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_InsertStyleSheetsIf__1___0_System_Boolean_System_Int32_System_Collections_Generic_IEnumerable_UnityEngine_UIElements_StyleSheet__}

Conditionally inserts an enumerable of style sheets into [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) starting at the specified index.

```csharp
public static T InsertStyleSheetsIf<T>(this T element, bool condition, int index, IEnumerable<StyleSheet?>? styleSheets) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`index` [int](https://learn.microsoft.com/dotnet/api/system.int32)

The index at which to start inserting style sheets.

`styleSheets` [IEnumerable](https://learn.microsoft.com/dotnet/api/system.collections.generic.ienumerable-1)\<StyleSheet?\>?

The style sheets to insert; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Style sheets are inserted in order; a style sheet that [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) already holds keeps its position.

### InsertStyleSheetsIf\<T\>\(T, bool, int, ReadOnlySpan\<StyleSheet\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_InsertStyleSheetsIf__1___0_System_Boolean_System_Int32_System_ReadOnlySpan_UnityEngine_UIElements_StyleSheet__}

Conditionally inserts a read-only span of style sheets into [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) starting at the specified index.

```csharp
public static T InsertStyleSheetsIf<T>(this T element, bool condition, int index, ReadOnlySpan<StyleSheet> styleSheets) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`index` [int](https://learn.microsoft.com/dotnet/api/system.int32)

The index at which to start inserting style sheets.

`styleSheets` [ReadOnlySpan](https://learn.microsoft.com/dotnet/api/system.readonlyspan-1)\<StyleSheet\>

The style sheets to insert; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Style sheets are inserted in order; a style sheet that [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html) already holds keeps its position.

### RemoveBoldUnityFontStyleAndWeight\<T\>\(T\) {#Aspid_FastTools_UIElements_VisualElementExtensions_RemoveBoldUnityFontStyleAndWeight__1___0_}

Removes bold from [`unityFontStyleAndWeight`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-unityFontStyleAndWeight.html), preserving any inline italic style.

```csharp
public static T RemoveBoldUnityFontStyleAndWeight<T>(this T element) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Transitions: [`Bold`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/FontStyle.Bold.html) → [`Normal`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/FontStyle.Normal.html),
[`BoldAndItalic`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/FontStyle.BoldAndItalic.html) → [`Italic`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/FontStyle.Italic.html).
Other values are left unchanged.
Only the inline [`unityFontStyleAndWeight`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-unityFontStyleAndWeight.html) value is read; a bold or italic
style resolved from USS (with no inline value set) reports as [`Normal`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/FontStyle.Normal.html),
so nothing is written and the USS style stays, including the bold it was meant to remove.

### RemoveChild\<T\>\(T, VisualElement?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_RemoveChild__1___0_UnityEngine_UIElements_VisualElement_}

Removes the specified child from the element.

```csharp
public static T RemoveChild<T>(this T element, VisualElement? child) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`child` VisualElement?

The child element to remove; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> or an element that is not a child leaves the element unchanged.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### RemoveChildAt\<T\>\(T, int\) {#Aspid_FastTools_UIElements_VisualElementExtensions_RemoveChildAt__1___0_System_Int32_}

Removes the child at the specified index from the element.

```csharp
public static T RemoveChildAt<T>(this T element, int index) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`index` [int](https://learn.microsoft.com/dotnet/api/system.int32)

The index of the child to remove.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Does nothing on an element without a [`contentContainer`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-contentContainer.html), such as a [`ListView`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.ListView.html) or a [`TreeView`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.TreeView.html).

### RemoveChildAtIf\<T\>\(T, bool, int\) {#Aspid_FastTools_UIElements_VisualElementExtensions_RemoveChildAtIf__1___0_System_Boolean_System_Int32_}

Conditionally removes the child at the specified index from the element.

```csharp
public static T RemoveChildAtIf<T>(this T element, bool condition, int index) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`index` [int](https://learn.microsoft.com/dotnet/api/system.int32)

The index of the child to remove.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Does nothing on an element without a [`contentContainer`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-contentContainer.html), such as a [`ListView`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.ListView.html) or a [`TreeView`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.TreeView.html).

### RemoveChildIf\<T\>\(T, bool, VisualElement?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_RemoveChildIf__1___0_System_Boolean_UnityEngine_UIElements_VisualElement_}

Conditionally removes the specified child from the element.

```csharp
public static T RemoveChildIf<T>(this T element, bool condition, VisualElement? child) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`child` VisualElement?

The child element to remove; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> or an element that is not a child leaves the element unchanged.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### RemoveChildren\<T\>\(T, params VisualElement?\[\]?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_RemoveChildren__1___0_UnityEngine_UIElements_VisualElement___}

Removes an array of child elements from the element.

```csharp
public static T RemoveChildren<T>(this T element, params VisualElement?[]? children) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`children` VisualElement?\[\]?

The children to remove; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries and elements that are not children are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### RemoveChildren\<T\>\(T, List\<VisualElement\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_RemoveChildren__1___0_System_Collections_Generic_List_UnityEngine_UIElements_VisualElement__}

Removes a list of child elements from the element.

```csharp
public static T RemoveChildren<T>(this T element, List<VisualElement>? children) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`children` [List](https://learn.microsoft.com/dotnet/api/system.collections.generic.list-1)\<VisualElement\>?

The children to remove; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries and elements that are not children are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### RemoveChildren\<T\>\(T, IEnumerable\<VisualElement?\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_RemoveChildren__1___0_System_Collections_Generic_IEnumerable_UnityEngine_UIElements_VisualElement__}

Removes an enumerable of child elements from the element.

```csharp
public static T RemoveChildren<T>(this T element, IEnumerable<VisualElement?>? children) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`children` [IEnumerable](https://learn.microsoft.com/dotnet/api/system.collections.generic.ienumerable-1)\<VisualElement?\>?

The children to remove; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries and elements that are not children are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

<code class="paramref">children</code> is copied before the first change, so it may be this element's own
[`Children`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement.Children.html).

### RemoveChildren\<T\>\(T, ReadOnlySpan\<VisualElement\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_RemoveChildren__1___0_System_ReadOnlySpan_UnityEngine_UIElements_VisualElement__}

Removes a read-only span of child elements from the element.

```csharp
public static T RemoveChildren<T>(this T element, ReadOnlySpan<VisualElement> children) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`children` [ReadOnlySpan](https://learn.microsoft.com/dotnet/api/system.readonlyspan-1)\<VisualElement\>

The children to remove; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries and elements that are not children are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### RemoveChildrenIf\<T\>\(T, bool, params VisualElement?\[\]?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_RemoveChildrenIf__1___0_System_Boolean_UnityEngine_UIElements_VisualElement___}

Conditionally removes an array of child elements from the element.

```csharp
public static T RemoveChildrenIf<T>(this T element, bool condition, params VisualElement?[]? children) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`children` VisualElement?\[\]?

The children to remove; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries and elements that are not children are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### RemoveChildrenIf\<T\>\(T, bool, List\<VisualElement\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_RemoveChildrenIf__1___0_System_Boolean_System_Collections_Generic_List_UnityEngine_UIElements_VisualElement__}

Conditionally removes a list of child elements from the element.

```csharp
public static T RemoveChildrenIf<T>(this T element, bool condition, List<VisualElement>? children) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`children` [List](https://learn.microsoft.com/dotnet/api/system.collections.generic.list-1)\<VisualElement\>?

The children to remove; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries and elements that are not children are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### RemoveChildrenIf\<T\>\(T, bool, IEnumerable\<VisualElement?\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_RemoveChildrenIf__1___0_System_Boolean_System_Collections_Generic_IEnumerable_UnityEngine_UIElements_VisualElement__}

Conditionally removes an enumerable of child elements from the element.

```csharp
public static T RemoveChildrenIf<T>(this T element, bool condition, IEnumerable<VisualElement?>? children) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`children` [IEnumerable](https://learn.microsoft.com/dotnet/api/system.collections.generic.ienumerable-1)\<VisualElement?\>?

The children to remove; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries and elements that are not children are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

<code class="paramref">children</code> is copied before the first change, so it may be this element's own
[`Children`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement.Children.html).

### RemoveChildrenIf\<T\>\(T, bool, ReadOnlySpan\<VisualElement\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_RemoveChildrenIf__1___0_System_Boolean_System_ReadOnlySpan_UnityEngine_UIElements_VisualElement__}

Conditionally removes a read-only span of child elements from the element.

```csharp
public static T RemoveChildrenIf<T>(this T element, bool condition, ReadOnlySpan<VisualElement> children) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`children` [ReadOnlySpan](https://learn.microsoft.com/dotnet/api/system.readonlyspan-1)\<VisualElement\>

The children to remove; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries and elements that are not children are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### RemoveClass\<T\>\(T, string?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_RemoveClass__1___0_System_String_}

Removes a USS class from the element.

```csharp
public static T RemoveClass<T>(this T element, string? className) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`className` [string](https://learn.microsoft.com/dotnet/api/system.string)?

The USS class name to remove; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> leaves the element unchanged.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### RemoveClassIf\<T\>\(T, bool, string?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_RemoveClassIf__1___0_System_Boolean_System_String_}

Conditionally removes a USS class from the element.

```csharp
public static T RemoveClassIf<T>(this T element, bool condition, string? className) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`className` [string](https://learn.microsoft.com/dotnet/api/system.string)?

The USS class name to remove; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> leaves the element unchanged.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### RemoveClasses\<T\>\(T, params string?\[\]?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_RemoveClasses__1___0_System_String___}

Removes an array of USS classes from the element.

```csharp
public static T RemoveClasses<T>(this T element, params string?[]? classNames) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`classNames` [string](https://learn.microsoft.com/dotnet/api/system.string)?\[\]?

The USS class names to remove; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### RemoveClasses\<T\>\(T, List\<string\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_RemoveClasses__1___0_System_Collections_Generic_List_System_String__}

Removes a list of USS classes from the element.

```csharp
public static T RemoveClasses<T>(this T element, List<string>? classNames) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`classNames` [List](https://learn.microsoft.com/dotnet/api/system.collections.generic.list-1)\<[string](https://learn.microsoft.com/dotnet/api/system.string)\>?

The USS class names to remove; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### RemoveClasses\<T\>\(T, IEnumerable\<string?\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_RemoveClasses__1___0_System_Collections_Generic_IEnumerable_System_String__}

Removes an enumerable of USS classes from the element.

```csharp
public static T RemoveClasses<T>(this T element, IEnumerable<string?>? classNames) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`classNames` [IEnumerable](https://learn.microsoft.com/dotnet/api/system.collections.generic.ienumerable-1)\<[string](https://learn.microsoft.com/dotnet/api/system.string)?\>?

The USS class names to remove; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

<code class="paramref">classNames</code> is copied before the first change, so it may read
[`GetClasses`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement.GetClasses.html) of this element, directly or through a LINQ query.

### RemoveClasses\<T\>\(T, ReadOnlySpan\<string\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_RemoveClasses__1___0_System_ReadOnlySpan_System_String__}

Removes a read-only span of USS classes from the element.

```csharp
public static T RemoveClasses<T>(this T element, ReadOnlySpan<string> classNames) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`classNames` [ReadOnlySpan](https://learn.microsoft.com/dotnet/api/system.readonlyspan-1)\<[string](https://learn.microsoft.com/dotnet/api/system.string)\>

The USS class names to remove; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### RemoveClassesIf\<T\>\(T, bool, params string?\[\]?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_RemoveClassesIf__1___0_System_Boolean_System_String___}

Conditionally removes an array of USS classes from the element.

```csharp
public static T RemoveClassesIf<T>(this T element, bool condition, params string?[]? classNames) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`classNames` [string](https://learn.microsoft.com/dotnet/api/system.string)?\[\]?

The USS class names to remove; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### RemoveClassesIf\<T\>\(T, bool, List\<string\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_RemoveClassesIf__1___0_System_Boolean_System_Collections_Generic_List_System_String__}

Conditionally removes a list of USS classes from the element.

```csharp
public static T RemoveClassesIf<T>(this T element, bool condition, List<string>? classNames) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`classNames` [List](https://learn.microsoft.com/dotnet/api/system.collections.generic.list-1)\<[string](https://learn.microsoft.com/dotnet/api/system.string)\>?

The USS class names to remove; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### RemoveClassesIf\<T\>\(T, bool, IEnumerable\<string?\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_RemoveClassesIf__1___0_System_Boolean_System_Collections_Generic_IEnumerable_System_String__}

Conditionally removes an enumerable of USS classes from the element.

```csharp
public static T RemoveClassesIf<T>(this T element, bool condition, IEnumerable<string?>? classNames) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`classNames` [IEnumerable](https://learn.microsoft.com/dotnet/api/system.collections.generic.ienumerable-1)\<[string](https://learn.microsoft.com/dotnet/api/system.string)?\>?

The USS class names to remove; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

<code class="paramref">classNames</code> is copied before the first change, so it may read
[`GetClasses`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement.GetClasses.html) of this element, directly or through a LINQ query.

### RemoveClassesIf\<T\>\(T, bool, ReadOnlySpan\<string\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_RemoveClassesIf__1___0_System_Boolean_System_ReadOnlySpan_System_String__}

Conditionally removes a read-only span of USS classes from the element.

```csharp
public static T RemoveClassesIf<T>(this T element, bool condition, ReadOnlySpan<string> classNames) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`classNames` [ReadOnlySpan](https://learn.microsoft.com/dotnet/api/system.readonlyspan-1)\<[string](https://learn.microsoft.com/dotnet/api/system.string)\>

The USS class names to remove; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### RemoveItalicUnityFontStyleAndWeight\<T\>\(T\) {#Aspid_FastTools_UIElements_VisualElementExtensions_RemoveItalicUnityFontStyleAndWeight__1___0_}

Removes italic from [`unityFontStyleAndWeight`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-unityFontStyleAndWeight.html), preserving any inline bold style.

```csharp
public static T RemoveItalicUnityFontStyleAndWeight<T>(this T element) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Transitions: [`Italic`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/FontStyle.Italic.html) → [`Normal`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/FontStyle.Normal.html),
[`BoldAndItalic`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/FontStyle.BoldAndItalic.html) → [`Bold`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/FontStyle.Bold.html).
Other values are left unchanged.
Only the inline [`unityFontStyleAndWeight`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-unityFontStyleAndWeight.html) value is read; a bold or italic
style resolved from USS (with no inline value set) reports as [`Normal`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/FontStyle.Normal.html),
so nothing is written and the USS style stays, including the italic it was meant to remove.

### RemoveStyleSheet\<T\>\(T, StyleSheet?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_RemoveStyleSheet__1___0_UnityEngine_UIElements_StyleSheet_}

Removes a style sheet from [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html).

```csharp
public static T RemoveStyleSheet<T>(this T element, StyleSheet? styleSheet) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`styleSheet` StyleSheet?

The style sheet to remove; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> leaves the element unchanged.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### RemoveStyleSheetFromResources\<T\>\(T, string\) {#Aspid_FastTools_UIElements_VisualElementExtensions_RemoveStyleSheetFromResources__1___0_System_String_}

Loads a [`StyleSheet`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.StyleSheet.html) from Resources and removes it from [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html).

```csharp
public static T RemoveStyleSheetFromResources<T>(this T element, string path) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`path` [string](https://learn.microsoft.com/dotnet/api/system.string)

The Resources-relative path to the style sheet asset.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Logs a warning and leaves the element unchanged when no asset is found at <code class="paramref">path</code>.

### RemoveStyleSheetFromResourcesIf\<T\>\(T, bool, string\) {#Aspid_FastTools_UIElements_VisualElementExtensions_RemoveStyleSheetFromResourcesIf__1___0_System_Boolean_System_String_}

Conditionally loads a [`StyleSheet`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.StyleSheet.html) from Resources and removes it from [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html).

```csharp
public static T RemoveStyleSheetFromResourcesIf<T>(this T element, bool condition, string path) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`path` [string](https://learn.microsoft.com/dotnet/api/system.string)

The Resources-relative path to the style sheet asset.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Logs a warning and leaves the element unchanged when no asset is found at <code class="paramref">path</code>.

### RemoveStyleSheetIf\<T\>\(T, bool, StyleSheet?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_RemoveStyleSheetIf__1___0_System_Boolean_UnityEngine_UIElements_StyleSheet_}

Conditionally removes a style sheet from [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html).

```csharp
public static T RemoveStyleSheetIf<T>(this T element, bool condition, StyleSheet? styleSheet) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`styleSheet` StyleSheet?

The style sheet to remove; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> leaves the element unchanged.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### RemoveStyleSheets\<T\>\(T, params StyleSheet?\[\]?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_RemoveStyleSheets__1___0_UnityEngine_UIElements_StyleSheet___}

Removes an array of style sheets from [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html).

```csharp
public static T RemoveStyleSheets<T>(this T element, params StyleSheet?[]? styleSheets) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`styleSheets` StyleSheet?\[\]?

The style sheets to remove; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### RemoveStyleSheets\<T\>\(T, List\<StyleSheet\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_RemoveStyleSheets__1___0_System_Collections_Generic_List_UnityEngine_UIElements_StyleSheet__}

Removes a list of style sheets from [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html).

```csharp
public static T RemoveStyleSheets<T>(this T element, List<StyleSheet>? styleSheets) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`styleSheets` [List](https://learn.microsoft.com/dotnet/api/system.collections.generic.list-1)\<StyleSheet\>?

The style sheets to remove; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### RemoveStyleSheets\<T\>\(T, IEnumerable\<StyleSheet?\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_RemoveStyleSheets__1___0_System_Collections_Generic_IEnumerable_UnityEngine_UIElements_StyleSheet__}

Removes an enumerable of style sheets from [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html).

```csharp
public static T RemoveStyleSheets<T>(this T element, IEnumerable<StyleSheet?>? styleSheets) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`styleSheets` [IEnumerable](https://learn.microsoft.com/dotnet/api/system.collections.generic.ienumerable-1)\<StyleSheet?\>?

The style sheets to remove; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### RemoveStyleSheets\<T\>\(T, ReadOnlySpan\<StyleSheet\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_RemoveStyleSheets__1___0_System_ReadOnlySpan_UnityEngine_UIElements_StyleSheet__}

Removes a read-only span of style sheets from [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html).

```csharp
public static T RemoveStyleSheets<T>(this T element, ReadOnlySpan<StyleSheet> styleSheets) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`styleSheets` [ReadOnlySpan](https://learn.microsoft.com/dotnet/api/system.readonlyspan-1)\<StyleSheet\>

The style sheets to remove; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### RemoveStyleSheetsFromResources\<T\>\(T, params string\[\]?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_RemoveStyleSheetsFromResources__1___0_System_String___}

Loads style sheets from an array of Resources paths and removes them from [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html).

```csharp
public static T RemoveStyleSheetsFromResources<T>(this T element, params string[]? paths) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`paths` [string](https://learn.microsoft.com/dotnet/api/system.string)\[\]?

The Resources-relative paths to the style sheet assets.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Logs a warning for each path where no asset is found and skips that path.

### RemoveStyleSheetsFromResources\<T\>\(T, List\<string\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_RemoveStyleSheetsFromResources__1___0_System_Collections_Generic_List_System_String__}

Loads style sheets from a list of Resources paths and removes them from [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html).

```csharp
public static T RemoveStyleSheetsFromResources<T>(this T element, List<string>? paths) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`paths` [List](https://learn.microsoft.com/dotnet/api/system.collections.generic.list-1)\<[string](https://learn.microsoft.com/dotnet/api/system.string)\>?

The Resources-relative paths to the style sheet assets.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Logs a warning for each path where no asset is found and skips that path.

### RemoveStyleSheetsFromResources\<T\>\(T, IEnumerable\<string\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_RemoveStyleSheetsFromResources__1___0_System_Collections_Generic_IEnumerable_System_String__}

Loads style sheets from an enumerable of Resources paths and removes them from [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html).

```csharp
public static T RemoveStyleSheetsFromResources<T>(this T element, IEnumerable<string>? paths) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`paths` [IEnumerable](https://learn.microsoft.com/dotnet/api/system.collections.generic.ienumerable-1)\<[string](https://learn.microsoft.com/dotnet/api/system.string)\>?

The Resources-relative paths to the style sheet assets.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Logs a warning for each path where no asset is found and skips that path.

### RemoveStyleSheetsFromResources\<T\>\(T, ReadOnlySpan\<string\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_RemoveStyleSheetsFromResources__1___0_System_ReadOnlySpan_System_String__}

Loads style sheets from a read-only span of Resources paths and removes them from [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html).

```csharp
public static T RemoveStyleSheetsFromResources<T>(this T element, ReadOnlySpan<string> paths) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`paths` [ReadOnlySpan](https://learn.microsoft.com/dotnet/api/system.readonlyspan-1)\<[string](https://learn.microsoft.com/dotnet/api/system.string)\>

The Resources-relative paths to the style sheet assets.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Logs a warning for each path where no asset is found and skips that path.

### RemoveStyleSheetsFromResourcesIf\<T\>\(T, bool, params string\[\]?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_RemoveStyleSheetsFromResourcesIf__1___0_System_Boolean_System_String___}

Conditionally loads style sheets from an array of Resources paths and removes them from [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html).

```csharp
public static T RemoveStyleSheetsFromResourcesIf<T>(this T element, bool condition, params string[]? paths) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`paths` [string](https://learn.microsoft.com/dotnet/api/system.string)\[\]?

The Resources-relative paths to the style sheet assets.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Logs a warning for each path where no asset is found and skips that path.

### RemoveStyleSheetsFromResourcesIf\<T\>\(T, bool, List\<string\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_RemoveStyleSheetsFromResourcesIf__1___0_System_Boolean_System_Collections_Generic_List_System_String__}

Conditionally loads style sheets from a list of Resources paths and removes them from [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html).

```csharp
public static T RemoveStyleSheetsFromResourcesIf<T>(this T element, bool condition, List<string>? paths) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`paths` [List](https://learn.microsoft.com/dotnet/api/system.collections.generic.list-1)\<[string](https://learn.microsoft.com/dotnet/api/system.string)\>?

The Resources-relative paths to the style sheet assets.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Logs a warning for each path where no asset is found and skips that path.

### RemoveStyleSheetsFromResourcesIf\<T\>\(T, bool, IEnumerable\<string\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_RemoveStyleSheetsFromResourcesIf__1___0_System_Boolean_System_Collections_Generic_IEnumerable_System_String__}

Conditionally loads style sheets from an enumerable of Resources paths and removes them from [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html).

```csharp
public static T RemoveStyleSheetsFromResourcesIf<T>(this T element, bool condition, IEnumerable<string>? paths) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`paths` [IEnumerable](https://learn.microsoft.com/dotnet/api/system.collections.generic.ienumerable-1)\<[string](https://learn.microsoft.com/dotnet/api/system.string)\>?

The Resources-relative paths to the style sheet assets.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Logs a warning for each path where no asset is found and skips that path.

### RemoveStyleSheetsFromResourcesIf\<T\>\(T, bool, ReadOnlySpan\<string\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_RemoveStyleSheetsFromResourcesIf__1___0_System_Boolean_System_ReadOnlySpan_System_String__}

Conditionally loads style sheets from a read-only span of Resources paths and removes them from [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html).

```csharp
public static T RemoveStyleSheetsFromResourcesIf<T>(this T element, bool condition, ReadOnlySpan<string> paths) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`paths` [ReadOnlySpan](https://learn.microsoft.com/dotnet/api/system.readonlyspan-1)\<[string](https://learn.microsoft.com/dotnet/api/system.string)\>

The Resources-relative paths to the style sheet assets.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Logs a warning for each path where no asset is found and skips that path.

### RemoveStyleSheetsIf\<T\>\(T, bool, params StyleSheet?\[\]?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_RemoveStyleSheetsIf__1___0_System_Boolean_UnityEngine_UIElements_StyleSheet___}

Conditionally removes an array of style sheets from [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html).

```csharp
public static T RemoveStyleSheetsIf<T>(this T element, bool condition, params StyleSheet?[]? styleSheets) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`styleSheets` StyleSheet?\[\]?

The style sheets to remove; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### RemoveStyleSheetsIf\<T\>\(T, bool, List\<StyleSheet\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_RemoveStyleSheetsIf__1___0_System_Boolean_System_Collections_Generic_List_UnityEngine_UIElements_StyleSheet__}

Conditionally removes a list of style sheets from [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html).

```csharp
public static T RemoveStyleSheetsIf<T>(this T element, bool condition, List<StyleSheet>? styleSheets) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`styleSheets` [List](https://learn.microsoft.com/dotnet/api/system.collections.generic.list-1)\<StyleSheet\>?

The style sheets to remove; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### RemoveStyleSheetsIf\<T\>\(T, bool, IEnumerable\<StyleSheet?\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_RemoveStyleSheetsIf__1___0_System_Boolean_System_Collections_Generic_IEnumerable_UnityEngine_UIElements_StyleSheet__}

Conditionally removes an enumerable of style sheets from [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html).

```csharp
public static T RemoveStyleSheetsIf<T>(this T element, bool condition, IEnumerable<StyleSheet?>? styleSheets) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`styleSheets` [IEnumerable](https://learn.microsoft.com/dotnet/api/system.collections.generic.ienumerable-1)\<StyleSheet?\>?

The style sheets to remove; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### RemoveStyleSheetsIf\<T\>\(T, bool, ReadOnlySpan\<StyleSheet\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_RemoveStyleSheetsIf__1___0_System_Boolean_System_ReadOnlySpan_UnityEngine_UIElements_StyleSheet__}

Conditionally removes a read-only span of style sheets from [`styleSheets`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-styleSheets.html).

```csharp
public static T RemoveStyleSheetsIf<T>(this T element, bool condition, ReadOnlySpan<StyleSheet> styleSheets) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`styleSheets` [ReadOnlySpan](https://learn.microsoft.com/dotnet/api/system.readonlyspan-1)\<StyleSheet\>

The style sheets to remove; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetAlignContent\<T\>\(T, StyleEnum\<Align\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetAlignContent__1___0_UnityEngine_UIElements_StyleEnum_UnityEngine_UIElements_Align__}

Sets [`alignContent`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-alignContent.html).

```csharp
public static T SetAlignContent<T>(this T element, StyleEnum<Align> value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleEnum\<Align\>

The content alignment to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetAlignContent\<T\>\(T, Align\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetAlignContent__1___0_UnityEngine_UIElements_Align_}

Sets [`alignContent`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-alignContent.html).

```csharp
public static T SetAlignContent<T>(this T element, Align value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` Align

The content alignment to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetAlignItems\<T\>\(T, StyleEnum\<Align\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetAlignItems__1___0_UnityEngine_UIElements_StyleEnum_UnityEngine_UIElements_Align__}

Sets [`alignItems`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-alignItems.html).

```csharp
public static T SetAlignItems<T>(this T element, StyleEnum<Align> value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleEnum\<Align\>

The children alignment to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetAlignItems\<T\>\(T, Align\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetAlignItems__1___0_UnityEngine_UIElements_Align_}

Sets [`alignItems`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-alignItems.html).

```csharp
public static T SetAlignItems<T>(this T element, Align value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` Align

The children alignment to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetAlignSelf\<T\>\(T, StyleEnum\<Align\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetAlignSelf__1___0_UnityEngine_UIElements_StyleEnum_UnityEngine_UIElements_Align__}

Sets [`alignSelf`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-alignSelf.html).

```csharp
public static T SetAlignSelf<T>(this T element, StyleEnum<Align> value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleEnum\<Align\>

The alignment to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetAlignSelf\<T\>\(T, Align\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetAlignSelf__1___0_UnityEngine_UIElements_Align_}

Sets [`alignSelf`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-alignSelf.html).

```csharp
public static T SetAlignSelf<T>(this T element, Align value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` Align

The alignment to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetAnimationDelay\<T\>\(T, StyleList\<float\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetAnimationDelay__1___0_UnityEngine_UIElements_StyleList_System_Single__}

Sets [`animationDelay`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-animationDelay.html).

```csharp
public static T SetAnimationDelay<T>(this T element, StyleList<float> value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleList\<[float](https://learn.microsoft.com/dotnet/api/system.single)\>

The start delay in seconds for each clip. A negative delay starts partway through the clip.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Available in Unity 6000.7 and newer.

### SetAnimationDirection\<T\>\(T, StyleList\<AnimationDirection\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetAnimationDirection__1___0_UnityEngine_UIElements_StyleList_UnityEngine_UIElements_AnimationDirection__}

Sets [`animationDirection`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-animationDirection.html).

```csharp
public static T SetAnimationDirection<T>(this T element, StyleList<AnimationDirection> value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleList\<AnimationDirection\>

The playback direction for each clip.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Available in Unity 6000.7 and newer.

### SetAnimationDuration\<T\>\(T, StyleList\<float\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetAnimationDuration__1___0_UnityEngine_UIElements_StyleList_System_Single__}

Sets [`animationDuration`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-animationDuration.html).

```csharp
public static T SetAnimationDuration<T>(this T element, StyleList<float> value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleList\<[float](https://learn.microsoft.com/dotnet/api/system.single)\>

The duration of one iteration in seconds for each clip. Zero uses the clip's own length.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Available in Unity 6000.7 and newer.

### SetAnimationIterationCount\<T\>\(T, StyleList\<AnimationIterationCount\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetAnimationIterationCount__1___0_UnityEngine_UIElements_StyleList_UnityEngine_UIElements_AnimationIterationCount__}

Sets [`animationIterationCount`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-animationIterationCount.html).

```csharp
public static T SetAnimationIterationCount<T>(this T element, StyleList<AnimationIterationCount> value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleList\<AnimationIterationCount\>

The number of iterations for each clip.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Available in Unity 6000.7 and newer.

### SetAnimationNames\<T\>\(T, StyleList\<UIAnimationClip\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetAnimationNames__1___0_UnityEngine_UIElements_StyleList_UnityEngine_UIElements_UIAnimationClip__}

Sets [`animationNames`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-animationNames.html).

```csharp
public static T SetAnimationNames<T>(this T element, StyleList<UIAnimationClip> value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleList\<UIAnimationClip\>

The clips to play on the element, in order of their corresponding animation settings.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Available in Unity 6000.7 and newer.

### SetAnimationPlayStates\<T\>\(T, StyleList\<AnimationPlayState\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetAnimationPlayStates__1___0_UnityEngine_UIElements_StyleList_UnityEngine_UIElements_AnimationPlayState__}

Sets [`animationPlayStates`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-animationPlayStates.html).

```csharp
public static T SetAnimationPlayStates<T>(this T element, StyleList<AnimationPlayState> value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleList\<AnimationPlayState\>

The running or paused state for each clip.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Available in Unity 6000.7 and newer.

### SetAspectRatio\<T\>\(T, StyleRatio\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetAspectRatio__1___0_UnityEngine_UIElements_StyleRatio_}

Sets [`aspectRatio`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-aspectRatio.html).

```csharp
public static T SetAspectRatio<T>(this T element, StyleRatio value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleRatio

The aspect ratio to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Available in Unity 6000.3 and newer.

### SetBackdropFilter\<T\>\(T, StyleList\<FilterFunction\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetBackdropFilter__1___0_UnityEngine_UIElements_StyleList_UnityEngine_UIElements_FilterFunction__}

Sets [`backdropFilter`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-backdropFilter.html).

```csharp
public static T SetBackdropFilter<T>(this T element, StyleList<FilterFunction> value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleList\<FilterFunction\>

The effects to apply behind the element. Rendering requires a screen-space panel and URP.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Available in Unity 6000.6 and newer.

### SetBackgroundColor\<T\>\(T, StyleColor\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetBackgroundColor__1___0_UnityEngine_UIElements_StyleColor_}

Sets [`backgroundColor`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-backgroundColor.html).

```csharp
public static T SetBackgroundColor<T>(this T element, StyleColor value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleColor

The background color to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetBackgroundColor\<T\>\(T, string\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetBackgroundColor__1___0_System_String_}

Sets [`backgroundColor`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-backgroundColor.html) from an HTML color string.

```csharp
public static T SetBackgroundColor<T>(this T element, string value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` [string](https://learn.microsoft.com/dotnet/api/system.string)

The HTML color string, such as <code>#FF0000</code> or <code>red</code>.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Logs a warning and leaves the element unchanged when <code class="paramref">value</code> cannot be parsed.

### SetBackgroundImage\<T\>\(T, StyleBackground\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetBackgroundImage__1___0_UnityEngine_UIElements_StyleBackground_}

Sets [`backgroundImage`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-backgroundImage.html).

```csharp
public static T SetBackgroundImage<T>(this T element, StyleBackground value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleBackground

The background image to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetBackgroundImage\<T\>\(T, Sprite\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetBackgroundImage__1___0_UnityEngine_Sprite_}

Sets [`backgroundImage`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-backgroundImage.html) to a [`Sprite`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/Sprite.html).

```csharp
public static T SetBackgroundImage<T>(this T element, Sprite value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` Sprite

The sprite to use as the background image.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetBackgroundImage\<T\>\(T, VectorImage\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetBackgroundImage__1___0_UnityEngine_UIElements_VectorImage_}

Sets [`backgroundImage`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-backgroundImage.html) to a [`VectorImage`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VectorImage.html).

```csharp
public static T SetBackgroundImage<T>(this T element, VectorImage value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` VectorImage

The vector image to use as the background image.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetBackgroundImageFromResources\<T\>\(T, string\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetBackgroundImageFromResources__1___0_System_String_}

Loads a [`Texture2D`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/Texture2D.html) from Resources and sets the [`backgroundImage`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-backgroundImage.html) property.

```csharp
public static T SetBackgroundImageFromResources<T>(this T element, string path) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`path` [string](https://learn.microsoft.com/dotnet/api/system.string)

The Resources path of the texture to load.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Logs a warning and leaves the element unchanged when no asset is found at <code class="paramref">path</code>.

### SetBackgroundPosition\<T\>\(T, StyleBackgroundPosition\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetBackgroundPosition__1___0_UnityEngine_UIElements_StyleBackgroundPosition_}

Sets [`backgroundPositionX`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-backgroundPositionX.html) and [`backgroundPositionY`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-backgroundPositionY.html).

```csharp
public static T SetBackgroundPosition<T>(this T element, StyleBackgroundPosition value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleBackgroundPosition

The background position to apply to both axes.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetBackgroundPosition\<T\>\(T, StyleBackgroundPosition?, StyleBackgroundPosition?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetBackgroundPosition__1___0_System_Nullable_UnityEngine_UIElements_StyleBackgroundPosition__System_Nullable_UnityEngine_UIElements_StyleBackgroundPosition__}

Sets [`backgroundPositionX`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-backgroundPositionX.html) and [`backgroundPositionY`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-backgroundPositionY.html).

```csharp
public static T SetBackgroundPosition<T>(this T element, StyleBackgroundPosition? x = null, StyleBackgroundPosition? y = null) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`x` StyleBackgroundPosition?

The horizontal background position, or <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> to leave unchanged.

`y` StyleBackgroundPosition?

The vertical background position, or <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> to leave unchanged.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetBackgroundPositionX\<T\>\(T, StyleBackgroundPosition\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetBackgroundPositionX__1___0_UnityEngine_UIElements_StyleBackgroundPosition_}

Sets [`backgroundPositionX`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-backgroundPositionX.html).

```csharp
public static T SetBackgroundPositionX<T>(this T element, StyleBackgroundPosition value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleBackgroundPosition

The horizontal background position to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetBackgroundPositionY\<T\>\(T, StyleBackgroundPosition\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetBackgroundPositionY__1___0_UnityEngine_UIElements_StyleBackgroundPosition_}

Sets [`backgroundPositionY`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-backgroundPositionY.html).

```csharp
public static T SetBackgroundPositionY<T>(this T element, StyleBackgroundPosition value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleBackgroundPosition

The vertical background position to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetBackgroundRepeat\<T\>\(T, StyleBackgroundRepeat\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetBackgroundRepeat__1___0_UnityEngine_UIElements_StyleBackgroundRepeat_}

Sets [`backgroundRepeat`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-backgroundRepeat.html).

```csharp
public static T SetBackgroundRepeat<T>(this T element, StyleBackgroundRepeat value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleBackgroundRepeat

The background repeat mode to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetBackgroundSize\<T\>\(T, StyleBackgroundSize\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetBackgroundSize__1___0_UnityEngine_UIElements_StyleBackgroundSize_}

Sets [`backgroundSize`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-backgroundSize.html).

```csharp
public static T SetBackgroundSize<T>(this T element, StyleBackgroundSize value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleBackgroundSize

The background size to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetBorderColor\<T\>\(T, StyleColor\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetBorderColor__1___0_UnityEngine_UIElements_StyleColor_}

Sets [`borderTopColor`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-borderTopColor.html), [`borderRightColor`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-borderRightColor.html),
[`borderBottomColor`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-borderBottomColor.html) and [`borderLeftColor`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-borderLeftColor.html).

```csharp
public static T SetBorderColor<T>(this T element, StyleColor value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleColor

The border color to apply to all sides.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetBorderColor\<T\>\(T, string\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetBorderColor__1___0_System_String_}

Sets the border color on all sides from an HTML color string.

```csharp
public static T SetBorderColor<T>(this T element, string value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` [string](https://learn.microsoft.com/dotnet/api/system.string)

The HTML color string, such as <code>#FF0000</code> or <code>red</code>.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Logs a warning and leaves the element unchanged when <code class="paramref">value</code> cannot be parsed.

### SetBorderColor\<T\>\(T, StyleColor?, StyleColor?, StyleColor?, StyleColor?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetBorderColor__1___0_System_Nullable_UnityEngine_UIElements_StyleColor__System_Nullable_UnityEngine_UIElements_StyleColor__System_Nullable_UnityEngine_UIElements_StyleColor__System_Nullable_UnityEngine_UIElements_StyleColor__}

Sets [`borderTopColor`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-borderTopColor.html), [`borderRightColor`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-borderRightColor.html),
[`borderBottomColor`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-borderBottomColor.html) and [`borderLeftColor`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-borderLeftColor.html).

```csharp
public static T SetBorderColor<T>(this T element, StyleColor? top = null, StyleColor? right = null, StyleColor? bottom = null, StyleColor? left = null) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`top` StyleColor?

The top border color, or <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> to leave unchanged.

`right` StyleColor?

The right border color, or <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> to leave unchanged.

`bottom` StyleColor?

The bottom border color, or <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> to leave unchanged.

`left` StyleColor?

The left border color, or <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> to leave unchanged.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Positional arguments follow the order top, right, bottom, left, so
<code>SetBorderColor(Color.red, Color.blue)</code> sets the top and the right side, not the vertical and horizontal pairs.
Name the arguments, or use [`VisualElementExtensions.SetBorderColorY<T>`](Aspid.FastTools.UIElements.VisualElementExtensions.md#Aspid_FastTools_UIElements_VisualElementExtensions_SetBorderColorY__1___0_UnityEngine_UIElements_StyleColor_) and [`VisualElementExtensions.SetBorderColorX<T>`](Aspid.FastTools.UIElements.VisualElementExtensions.md#Aspid_FastTools_UIElements_VisualElementExtensions_SetBorderColorX__1___0_UnityEngine_UIElements_StyleColor_) for pairs.

### SetBorderColorBottom\<T\>\(T, StyleColor\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetBorderColorBottom__1___0_UnityEngine_UIElements_StyleColor_}

Sets [`borderBottomColor`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-borderBottomColor.html).

```csharp
public static T SetBorderColorBottom<T>(this T element, StyleColor value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleColor

The bottom border color to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetBorderColorBottom\<T\>\(T, string\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetBorderColorBottom__1___0_System_String_}

Sets the bottom border color from an HTML color string.

```csharp
public static T SetBorderColorBottom<T>(this T element, string value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` [string](https://learn.microsoft.com/dotnet/api/system.string)

The HTML color string, such as <code>#FF0000</code> or <code>red</code>.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Logs a warning and leaves the element unchanged when <code class="paramref">value</code> cannot be parsed.

### SetBorderColorLeft\<T\>\(T, StyleColor\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetBorderColorLeft__1___0_UnityEngine_UIElements_StyleColor_}

Sets [`borderLeftColor`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-borderLeftColor.html).

```csharp
public static T SetBorderColorLeft<T>(this T element, StyleColor value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleColor

The left border color to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetBorderColorLeft\<T\>\(T, string\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetBorderColorLeft__1___0_System_String_}

Sets the left border color from an HTML color string.

```csharp
public static T SetBorderColorLeft<T>(this T element, string value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` [string](https://learn.microsoft.com/dotnet/api/system.string)

The HTML color string, such as <code>#FF0000</code> or <code>red</code>.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Logs a warning and leaves the element unchanged when <code class="paramref">value</code> cannot be parsed.

### SetBorderColorRight\<T\>\(T, StyleColor\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetBorderColorRight__1___0_UnityEngine_UIElements_StyleColor_}

Sets [`borderRightColor`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-borderRightColor.html).

```csharp
public static T SetBorderColorRight<T>(this T element, StyleColor value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleColor

The right border color to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetBorderColorRight\<T\>\(T, string\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetBorderColorRight__1___0_System_String_}

Sets the right border color from an HTML color string.

```csharp
public static T SetBorderColorRight<T>(this T element, string value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` [string](https://learn.microsoft.com/dotnet/api/system.string)

The HTML color string, such as <code>#FF0000</code> or <code>red</code>.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Logs a warning and leaves the element unchanged when <code class="paramref">value</code> cannot be parsed.

### SetBorderColorTop\<T\>\(T, StyleColor\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetBorderColorTop__1___0_UnityEngine_UIElements_StyleColor_}

Sets [`borderTopColor`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-borderTopColor.html).

```csharp
public static T SetBorderColorTop<T>(this T element, StyleColor value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleColor

The top border color to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetBorderColorTop\<T\>\(T, string\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetBorderColorTop__1___0_System_String_}

Sets the top border color from an HTML color string.

```csharp
public static T SetBorderColorTop<T>(this T element, string value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` [string](https://learn.microsoft.com/dotnet/api/system.string)

The HTML color string, such as <code>#FF0000</code> or <code>red</code>.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Logs a warning and leaves the element unchanged when <code class="paramref">value</code> cannot be parsed.

### SetBorderColorX\<T\>\(T, StyleColor\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetBorderColorX__1___0_UnityEngine_UIElements_StyleColor_}

Sets [`borderRightColor`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-borderRightColor.html) and [`borderLeftColor`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-borderLeftColor.html).

```csharp
public static T SetBorderColorX<T>(this T element, StyleColor value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleColor

The border color to apply to the left and right sides.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetBorderColorX\<T\>\(T, string\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetBorderColorX__1___0_System_String_}

Sets the left and right border colors from an HTML color string.

```csharp
public static T SetBorderColorX<T>(this T element, string value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` [string](https://learn.microsoft.com/dotnet/api/system.string)

The HTML color string, such as <code>#FF0000</code> or <code>red</code>.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Logs a warning and leaves the element unchanged when <code class="paramref">value</code> cannot be parsed.

### SetBorderColorY\<T\>\(T, StyleColor\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetBorderColorY__1___0_UnityEngine_UIElements_StyleColor_}

Sets [`borderTopColor`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-borderTopColor.html) and [`borderBottomColor`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-borderBottomColor.html).

```csharp
public static T SetBorderColorY<T>(this T element, StyleColor value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleColor

The border color to apply to the top and bottom sides.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetBorderColorY\<T\>\(T, string\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetBorderColorY__1___0_System_String_}

Sets the top and bottom border colors from an HTML color string.

```csharp
public static T SetBorderColorY<T>(this T element, string value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` [string](https://learn.microsoft.com/dotnet/api/system.string)

The HTML color string, such as <code>#FF0000</code> or <code>red</code>.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Logs a warning and leaves the element unchanged when <code class="paramref">value</code> cannot be parsed.

### SetBorderRadius\<T\>\(T, StyleLength\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetBorderRadius__1___0_UnityEngine_UIElements_StyleLength_}

Sets [`borderTopLeftRadius`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-borderTopLeftRadius.html), [`borderTopRightRadius`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-borderTopRightRadius.html),
[`borderBottomRightRadius`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-borderBottomRightRadius.html) and [`borderBottomLeftRadius`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-borderBottomLeftRadius.html).

```csharp
public static T SetBorderRadius<T>(this T element, StyleLength value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleLength

The border radius to apply to all corners.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetBorderRadius\<T\>\(T, StyleLength?, StyleLength?, StyleLength?, StyleLength?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetBorderRadius__1___0_System_Nullable_UnityEngine_UIElements_StyleLength__System_Nullable_UnityEngine_UIElements_StyleLength__System_Nullable_UnityEngine_UIElements_StyleLength__System_Nullable_UnityEngine_UIElements_StyleLength__}

Sets [`borderTopLeftRadius`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-borderTopLeftRadius.html), [`borderTopRightRadius`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-borderTopRightRadius.html),
[`borderBottomRightRadius`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-borderBottomRightRadius.html) and [`borderBottomLeftRadius`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-borderBottomLeftRadius.html).

```csharp
public static T SetBorderRadius<T>(this T element, StyleLength? topLeft = null, StyleLength? topRight = null, StyleLength? bottomRight = null, StyleLength? bottomLeft = null) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`topLeft` StyleLength?

The top-left radius, or <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> to leave unchanged.

`topRight` StyleLength?

The top-right radius, or <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> to leave unchanged.

`bottomRight` StyleLength?

The bottom-right radius, or <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> to leave unchanged.

`bottomLeft` StyleLength?

The bottom-left radius, or <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> to leave unchanged.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Positional arguments follow the order top-left, top-right, bottom-right, bottom-left, so
<code>SetBorderRadius(8, 4)</code> sets the top-left and the top-right corner, not the diagonal pairs.

### SetBorderRadiusBottom\<T\>\(T, StyleLength\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetBorderRadiusBottom__1___0_UnityEngine_UIElements_StyleLength_}

Sets [`borderBottomRightRadius`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-borderBottomRightRadius.html) and [`borderBottomLeftRadius`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-borderBottomLeftRadius.html).

```csharp
public static T SetBorderRadiusBottom<T>(this T element, StyleLength value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleLength

The radius to apply to both bottom corners.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetBorderRadiusBottomLeft\<T\>\(T, StyleLength\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetBorderRadiusBottomLeft__1___0_UnityEngine_UIElements_StyleLength_}

Sets [`borderBottomLeftRadius`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-borderBottomLeftRadius.html).

```csharp
public static T SetBorderRadiusBottomLeft<T>(this T element, StyleLength value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleLength

The bottom-left corner radius to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetBorderRadiusBottomRight\<T\>\(T, StyleLength\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetBorderRadiusBottomRight__1___0_UnityEngine_UIElements_StyleLength_}

Sets [`borderBottomRightRadius`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-borderBottomRightRadius.html).

```csharp
public static T SetBorderRadiusBottomRight<T>(this T element, StyleLength value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleLength

The bottom-right corner radius to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetBorderRadiusLeft\<T\>\(T, StyleLength\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetBorderRadiusLeft__1___0_UnityEngine_UIElements_StyleLength_}

Sets [`borderTopLeftRadius`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-borderTopLeftRadius.html) and [`borderBottomLeftRadius`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-borderBottomLeftRadius.html).

```csharp
public static T SetBorderRadiusLeft<T>(this T element, StyleLength value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleLength

The radius to apply to both left corners.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetBorderRadiusRight\<T\>\(T, StyleLength\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetBorderRadiusRight__1___0_UnityEngine_UIElements_StyleLength_}

Sets [`borderTopRightRadius`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-borderTopRightRadius.html) and [`borderBottomRightRadius`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-borderBottomRightRadius.html).

```csharp
public static T SetBorderRadiusRight<T>(this T element, StyleLength value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleLength

The radius to apply to both right corners.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetBorderRadiusTop\<T\>\(T, StyleLength\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetBorderRadiusTop__1___0_UnityEngine_UIElements_StyleLength_}

Sets [`borderTopLeftRadius`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-borderTopLeftRadius.html) and [`borderTopRightRadius`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-borderTopRightRadius.html).

```csharp
public static T SetBorderRadiusTop<T>(this T element, StyleLength value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleLength

The radius to apply to both top corners.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetBorderRadiusTopLeft\<T\>\(T, StyleLength\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetBorderRadiusTopLeft__1___0_UnityEngine_UIElements_StyleLength_}

Sets [`borderTopLeftRadius`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-borderTopLeftRadius.html).

```csharp
public static T SetBorderRadiusTopLeft<T>(this T element, StyleLength value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleLength

The top-left corner radius to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetBorderRadiusTopRight\<T\>\(T, StyleLength\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetBorderRadiusTopRight__1___0_UnityEngine_UIElements_StyleLength_}

Sets [`borderTopRightRadius`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-borderTopRightRadius.html).

```csharp
public static T SetBorderRadiusTopRight<T>(this T element, StyleLength value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleLength

The top-right corner radius to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetBorderWidth\<T\>\(T, StyleFloat\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetBorderWidth__1___0_UnityEngine_UIElements_StyleFloat_}

Sets [`borderTopWidth`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-borderTopWidth.html), [`borderRightWidth`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-borderRightWidth.html),
[`borderBottomWidth`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-borderBottomWidth.html) and [`borderLeftWidth`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-borderLeftWidth.html).

```csharp
public static T SetBorderWidth<T>(this T element, StyleFloat value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleFloat

The border width to apply to all sides.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetBorderWidth\<T\>\(T, StyleFloat?, StyleFloat?, StyleFloat?, StyleFloat?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetBorderWidth__1___0_System_Nullable_UnityEngine_UIElements_StyleFloat__System_Nullable_UnityEngine_UIElements_StyleFloat__System_Nullable_UnityEngine_UIElements_StyleFloat__System_Nullable_UnityEngine_UIElements_StyleFloat__}

Sets [`borderTopWidth`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-borderTopWidth.html), [`borderRightWidth`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-borderRightWidth.html),
[`borderBottomWidth`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-borderBottomWidth.html) and [`borderLeftWidth`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-borderLeftWidth.html).

```csharp
public static T SetBorderWidth<T>(this T element, StyleFloat? top = null, StyleFloat? right = null, StyleFloat? bottom = null, StyleFloat? left = null) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`top` StyleFloat?

The top border width, or <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> to leave unchanged.

`right` StyleFloat?

The right border width, or <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> to leave unchanged.

`bottom` StyleFloat?

The bottom border width, or <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> to leave unchanged.

`left` StyleFloat?

The left border width, or <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> to leave unchanged.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Positional arguments follow the order top, right, bottom, left, so
<code>SetBorderWidth(8, 4)</code> sets the top and the right side, not the vertical and horizontal pairs.
Name the arguments, or use [`VisualElementExtensions.SetBorderWidthY<T>`](Aspid.FastTools.UIElements.VisualElementExtensions.md#Aspid_FastTools_UIElements_VisualElementExtensions_SetBorderWidthY__1___0_UnityEngine_UIElements_StyleFloat_) and [`VisualElementExtensions.SetBorderWidthX<T>`](Aspid.FastTools.UIElements.VisualElementExtensions.md#Aspid_FastTools_UIElements_VisualElementExtensions_SetBorderWidthX__1___0_UnityEngine_UIElements_StyleFloat_) for pairs.

### SetBorderWidthBottom\<T\>\(T, StyleFloat\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetBorderWidthBottom__1___0_UnityEngine_UIElements_StyleFloat_}

Sets [`borderBottomWidth`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-borderBottomWidth.html).

```csharp
public static T SetBorderWidthBottom<T>(this T element, StyleFloat value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleFloat

The bottom border width to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetBorderWidthLeft\<T\>\(T, StyleFloat\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetBorderWidthLeft__1___0_UnityEngine_UIElements_StyleFloat_}

Sets [`borderLeftWidth`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-borderLeftWidth.html).

```csharp
public static T SetBorderWidthLeft<T>(this T element, StyleFloat value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleFloat

The left border width to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetBorderWidthRight\<T\>\(T, StyleFloat\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetBorderWidthRight__1___0_UnityEngine_UIElements_StyleFloat_}

Sets [`borderRightWidth`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-borderRightWidth.html).

```csharp
public static T SetBorderWidthRight<T>(this T element, StyleFloat value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleFloat

The right border width to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetBorderWidthTop\<T\>\(T, StyleFloat\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetBorderWidthTop__1___0_UnityEngine_UIElements_StyleFloat_}

Sets [`borderTopWidth`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-borderTopWidth.html).

```csharp
public static T SetBorderWidthTop<T>(this T element, StyleFloat value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleFloat

The top border width to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetBorderWidthX\<T\>\(T, StyleFloat\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetBorderWidthX__1___0_UnityEngine_UIElements_StyleFloat_}

Sets [`borderLeftWidth`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-borderLeftWidth.html) and [`borderRightWidth`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-borderRightWidth.html).

```csharp
public static T SetBorderWidthX<T>(this T element, StyleFloat value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleFloat

The border width to apply to the left and right sides.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetBorderWidthY\<T\>\(T, StyleFloat\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetBorderWidthY__1___0_UnityEngine_UIElements_StyleFloat_}

Sets [`borderTopWidth`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-borderTopWidth.html) and [`borderBottomWidth`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-borderBottomWidth.html).

```csharp
public static T SetBorderWidthY<T>(this T element, StyleFloat value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleFloat

The border width to apply to the top and bottom sides.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetBottom\<T\>\(T, StyleLength\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetBottom__1___0_UnityEngine_UIElements_StyleLength_}

Sets [`bottom`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-bottom.html).

```csharp
public static T SetBottom<T>(this T element, StyleLength value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleLength

The bottom offset to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetBoxShadow\<T\>\(T, StyleBoxShadow\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetBoxShadow__1___0_UnityEngine_UIElements_StyleBoxShadow_}

Sets [`boxShadow`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-boxShadow.html).

```csharp
public static T SetBoxShadow<T>(this T element, StyleBoxShadow value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleBoxShadow

The inset or outer shadow of the element's box.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Available in Unity 6000.7 and newer.

### SetColor\<T\>\(T, StyleColor\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetColor__1___0_UnityEngine_UIElements_StyleColor_}

Sets [`color`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-color.html).

```csharp
public static T SetColor<T>(this T element, StyleColor value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleColor

The text color to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetColor\<T\>\(T, string\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetColor__1___0_System_String_}

Sets [`color`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-color.html) from an HTML color string.

```csharp
public static T SetColor<T>(this T element, string value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` [string](https://learn.microsoft.com/dotnet/api/system.string)

The HTML color string, such as <code>#FF0000</code> or <code>red</code>.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Logs a warning and leaves the element unchanged when <code class="paramref">value</code> cannot be parsed.

### SetColumnGap\<T\>\(T, StyleLength\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetColumnGap__1___0_UnityEngine_UIElements_StyleLength_}

Sets [`columnGap`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-columnGap.html).

```csharp
public static T SetColumnGap<T>(this T element, StyleLength value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleLength

The horizontal space between columns.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Available in Unity 6000.7 and newer.

### SetCursor\<T\>\(T, StyleCursor\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetCursor__1___0_UnityEngine_UIElements_StyleCursor_}

Sets [`cursor`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-cursor.html).

```csharp
public static T SetCursor<T>(this T element, StyleCursor value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleCursor

The cursor style to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetDataSource\<T\>\(T, object\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetDataSource__1___0_System_Object_}

Sets [`dataSource`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-dataSource.html).

```csharp
public static T SetDataSource<T>(this T element, object value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` [object](https://learn.microsoft.com/dotnet/api/system.object)

The data source to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetDataSourcePath\<T\>\(T, PropertyPath\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetDataSourcePath__1___0_Unity_Properties_PropertyPath_}

Sets [`dataSourcePath`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-dataSourcePath.html).

```csharp
public static T SetDataSourcePath<T>(this T element, PropertyPath value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` PropertyPath

The data source path to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetDataSourceType\<T\>\(T, Type\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetDataSourceType__1___0_System_Type_}

Sets [`dataSourceType`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-dataSourceType.html).

```csharp
public static T SetDataSourceType<T>(this T element, Type value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` [Type](https://learn.microsoft.com/dotnet/api/system.type)

The data source type to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

The type is only a design-time hint for the UI Builder; it does not affect runtime binding.

### SetDisablePlayModeTint\<T\>\(T, bool\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetDisablePlayModeTint__1___0_System_Boolean_}

Sets [`disablePlayModeTint`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-disablePlayModeTint.html).

```csharp
public static T SetDisablePlayModeTint<T>(this T element, bool value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the play-mode tint is not applied to the element and its children.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetDisplay\<T\>\(T, StyleEnum\<DisplayStyle\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetDisplay__1___0_UnityEngine_UIElements_StyleEnum_UnityEngine_UIElements_DisplayStyle__}

Sets [`display`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-display.html).

```csharp
public static T SetDisplay<T>(this T element, StyleEnum<DisplayStyle> value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleEnum\<DisplayStyle\>

The display mode to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetDisplay\<T\>\(T, DisplayStyle\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetDisplay__1___0_UnityEngine_UIElements_DisplayStyle_}

Sets [`display`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-display.html).

```csharp
public static T SetDisplay<T>(this T element, DisplayStyle value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` DisplayStyle

The display mode to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetDistance\<T\>\(T, StyleLength\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetDistance__1___0_UnityEngine_UIElements_StyleLength_}

Sets [`top`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-top.html), [`right`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-right.html),
[`bottom`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-bottom.html) and [`left`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-left.html).

```csharp
public static T SetDistance<T>(this T element, StyleLength value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleLength

The distance to apply to all sides.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetDistance\<T\>\(T, StyleLength?, StyleLength?, StyleLength?, StyleLength?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetDistance__1___0_System_Nullable_UnityEngine_UIElements_StyleLength__System_Nullable_UnityEngine_UIElements_StyleLength__System_Nullable_UnityEngine_UIElements_StyleLength__System_Nullable_UnityEngine_UIElements_StyleLength__}

Sets [`top`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-top.html), [`right`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-right.html),
[`bottom`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-bottom.html) and [`left`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-left.html).

```csharp
public static T SetDistance<T>(this T element, StyleLength? top = null, StyleLength? right = null, StyleLength? bottom = null, StyleLength? left = null) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`top` StyleLength?

The top offset, or <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> to leave unchanged.

`right` StyleLength?

The right offset, or <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> to leave unchanged.

`bottom` StyleLength?

The bottom offset, or <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> to leave unchanged.

`left` StyleLength?

The left offset, or <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> to leave unchanged.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Positional arguments follow the order top, right, bottom, left, so
<code>SetDistance(8, 4)</code> sets the top and the right offset, not the vertical and horizontal pairs.
Name the arguments, or use [`VisualElementExtensions.SetDistanceY<T>`](Aspid.FastTools.UIElements.VisualElementExtensions.md#Aspid_FastTools_UIElements_VisualElementExtensions_SetDistanceY__1___0_UnityEngine_UIElements_StyleLength_) and [`VisualElementExtensions.SetDistanceX<T>`](Aspid.FastTools.UIElements.VisualElementExtensions.md#Aspid_FastTools_UIElements_VisualElementExtensions_SetDistanceX__1___0_UnityEngine_UIElements_StyleLength_) for pairs.

### SetDistanceX\<T\>\(T, StyleLength\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetDistanceX__1___0_UnityEngine_UIElements_StyleLength_}

Sets [`right`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-right.html) and [`left`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-left.html).

```csharp
public static T SetDistanceX<T>(this T element, StyleLength value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleLength

The horizontal offset to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetDistanceY\<T\>\(T, StyleLength\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetDistanceY__1___0_UnityEngine_UIElements_StyleLength_}

Sets [`top`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-top.html) and [`bottom`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-bottom.html).

```csharp
public static T SetDistanceY<T>(this T element, StyleLength value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleLength

The vertical offset to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetEnabledSelf\<T\>\(T, bool\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetEnabledSelf__1___0_System_Boolean_}

Enables or disables the element via [`SetEnabled`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement.SetEnabled.html).

```csharp
public static T SetEnabledSelf<T>(this T element, bool value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the element is enabled; a disabled element receives most events no longer.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetFilter\<T\>\(T, StyleList\<FilterFunction\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetFilter__1___0_UnityEngine_UIElements_StyleList_UnityEngine_UIElements_FilterFunction__}

Sets [`filter`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-filter.html).

```csharp
public static T SetFilter<T>(this T element, StyleList<FilterFunction> value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleList\<FilterFunction\>

The filter effects to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Available in Unity 6000.3 and newer.

### SetFlexBasis\<T\>\(T, StyleLength\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetFlexBasis__1___0_UnityEngine_UIElements_StyleLength_}

Sets [`flexBasis`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-flexBasis.html).

```csharp
public static T SetFlexBasis<T>(this T element, StyleLength value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleLength

The flex basis to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetFlexDirection\<T\>\(T, StyleEnum\<FlexDirection\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetFlexDirection__1___0_UnityEngine_UIElements_StyleEnum_UnityEngine_UIElements_FlexDirection__}

Sets [`flexDirection`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-flexDirection.html).

```csharp
public static T SetFlexDirection<T>(this T element, StyleEnum<FlexDirection> value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleEnum\<FlexDirection\>

The flex direction to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetFlexDirection\<T\>\(T, FlexDirection\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetFlexDirection__1___0_UnityEngine_UIElements_FlexDirection_}

Sets [`flexDirection`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-flexDirection.html).

```csharp
public static T SetFlexDirection<T>(this T element, FlexDirection value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` FlexDirection

The flex direction to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetFlexGrow\<T\>\(T, StyleFloat\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetFlexGrow__1___0_UnityEngine_UIElements_StyleFloat_}

Sets [`flexGrow`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-flexGrow.html).

```csharp
public static T SetFlexGrow<T>(this T element, StyleFloat value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleFloat

The flex grow factor to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetFlexShrink\<T\>\(T, StyleFloat\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetFlexShrink__1___0_UnityEngine_UIElements_StyleFloat_}

Sets [`flexShrink`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-flexShrink.html).

```csharp
public static T SetFlexShrink<T>(this T element, StyleFloat value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleFloat

The flex shrink factor to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetFlexWrap\<T\>\(T, StyleEnum\<Wrap\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetFlexWrap__1___0_UnityEngine_UIElements_StyleEnum_UnityEngine_UIElements_Wrap__}

Sets [`flexWrap`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-flexWrap.html).

```csharp
public static T SetFlexWrap<T>(this T element, StyleEnum<Wrap> value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleEnum\<Wrap\>

The flex wrap mode to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetFlexWrap\<T\>\(T, Wrap\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetFlexWrap__1___0_UnityEngine_UIElements_Wrap_}

Sets [`flexWrap`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-flexWrap.html).

```csharp
public static T SetFlexWrap<T>(this T element, Wrap value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` Wrap

The flex wrap mode to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetFontSize\<T\>\(T, StyleLength\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetFontSize__1___0_UnityEngine_UIElements_StyleLength_}

Sets [`fontSize`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-fontSize.html).

```csharp
public static T SetFontSize<T>(this T element, StyleLength value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleLength

The font size to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetGap\<T\>\(T, StyleLength\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetGap__1___0_UnityEngine_UIElements_StyleLength_}

Sets [`rowGap`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-rowGap.html) and [`columnGap`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-columnGap.html).

```csharp
public static T SetGap<T>(this T element, StyleLength value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleLength

The space between adjacent rows and between adjacent columns.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Available in Unity 6000.7 and newer.

### SetGap\<T\>\(T, StyleLength, StyleLength\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetGap__1___0_UnityEngine_UIElements_StyleLength_UnityEngine_UIElements_StyleLength_}

Sets [`rowGap`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-rowGap.html) and [`columnGap`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-columnGap.html).

```csharp
public static T SetGap<T>(this T element, StyleLength row, StyleLength column) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`row` StyleLength

The vertical space between rows.

`column` StyleLength

The horizontal space between columns.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Available in Unity 6000.7 and newer.

### SetHeight\<T\>\(T, StyleLength\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetHeight__1___0_UnityEngine_UIElements_StyleLength_}

Sets [`height`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-height.html).

```csharp
public static T SetHeight<T>(this T element, StyleLength value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleLength

The height to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetJustifyContent\<T\>\(T, StyleEnum\<Justify\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetJustifyContent__1___0_UnityEngine_UIElements_StyleEnum_UnityEngine_UIElements_Justify__}

Sets [`justifyContent`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-justifyContent.html).

```csharp
public static T SetJustifyContent<T>(this T element, StyleEnum<Justify> value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleEnum\<Justify\>

The justify content mode to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetJustifyContent\<T\>\(T, Justify\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetJustifyContent__1___0_UnityEngine_UIElements_Justify_}

Sets [`justifyContent`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-justifyContent.html).

```csharp
public static T SetJustifyContent<T>(this T element, Justify value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` Justify

The justify content mode to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetLanguageDirection\<T\>\(T, LanguageDirection\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetLanguageDirection__1___0_UnityEngine_UIElements_LanguageDirection_}

Sets [`languageDirection`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-languageDirection.html).

```csharp
public static T SetLanguageDirection<T>(this T element, LanguageDirection value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` LanguageDirection

The language direction to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetLeft\<T\>\(T, StyleLength\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetLeft__1___0_UnityEngine_UIElements_StyleLength_}

Sets [`left`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-left.html).

```csharp
public static T SetLeft<T>(this T element, StyleLength value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleLength

The left offset to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetLetterSpacing\<T\>\(T, StyleLength\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetLetterSpacing__1___0_UnityEngine_UIElements_StyleLength_}

Sets [`letterSpacing`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-letterSpacing.html).

```csharp
public static T SetLetterSpacing<T>(this T element, StyleLength value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleLength

The letter spacing to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetMargin\<T\>\(T, StyleLength\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetMargin__1___0_UnityEngine_UIElements_StyleLength_}

Sets [`marginTop`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-marginTop.html), [`marginRight`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-marginRight.html),
[`marginBottom`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-marginBottom.html) and [`marginLeft`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-marginLeft.html).

```csharp
public static T SetMargin<T>(this T element, StyleLength value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleLength

The margin to apply to all sides.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetMargin\<T\>\(T, StyleLength?, StyleLength?, StyleLength?, StyleLength?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetMargin__1___0_System_Nullable_UnityEngine_UIElements_StyleLength__System_Nullable_UnityEngine_UIElements_StyleLength__System_Nullable_UnityEngine_UIElements_StyleLength__System_Nullable_UnityEngine_UIElements_StyleLength__}

Sets [`marginTop`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-marginTop.html), [`marginRight`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-marginRight.html),
[`marginBottom`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-marginBottom.html) and [`marginLeft`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-marginLeft.html).

```csharp
public static T SetMargin<T>(this T element, StyleLength? top = null, StyleLength? right = null, StyleLength? bottom = null, StyleLength? left = null) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`top` StyleLength?

The top margin, or <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> to leave unchanged.

`right` StyleLength?

The right margin, or <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> to leave unchanged.

`bottom` StyleLength?

The bottom margin, or <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> to leave unchanged.

`left` StyleLength?

The left margin, or <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> to leave unchanged.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Positional arguments follow the order top, right, bottom, left, so
<code>SetMargin(8, 4)</code> sets the top and the right side, not the vertical and horizontal pairs.
Name the arguments, or use [`VisualElementExtensions.SetMarginY<T>`](Aspid.FastTools.UIElements.VisualElementExtensions.md#Aspid_FastTools_UIElements_VisualElementExtensions_SetMarginY__1___0_UnityEngine_UIElements_StyleLength_) and [`VisualElementExtensions.SetMarginX<T>`](Aspid.FastTools.UIElements.VisualElementExtensions.md#Aspid_FastTools_UIElements_VisualElementExtensions_SetMarginX__1___0_UnityEngine_UIElements_StyleLength_) for pairs.

### SetMarginBottom\<T\>\(T, StyleLength\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetMarginBottom__1___0_UnityEngine_UIElements_StyleLength_}

Sets [`marginBottom`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-marginBottom.html).

```csharp
public static T SetMarginBottom<T>(this T element, StyleLength value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleLength

The bottom margin to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetMarginLeft\<T\>\(T, StyleLength\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetMarginLeft__1___0_UnityEngine_UIElements_StyleLength_}

Sets [`marginLeft`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-marginLeft.html).

```csharp
public static T SetMarginLeft<T>(this T element, StyleLength value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleLength

The left margin to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetMarginRight\<T\>\(T, StyleLength\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetMarginRight__1___0_UnityEngine_UIElements_StyleLength_}

Sets [`marginRight`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-marginRight.html).

```csharp
public static T SetMarginRight<T>(this T element, StyleLength value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleLength

The right margin to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetMarginTop\<T\>\(T, StyleLength\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetMarginTop__1___0_UnityEngine_UIElements_StyleLength_}

Sets [`marginTop`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-marginTop.html).

```csharp
public static T SetMarginTop<T>(this T element, StyleLength value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleLength

The top margin to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetMarginX\<T\>\(T, StyleLength\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetMarginX__1___0_UnityEngine_UIElements_StyleLength_}

Sets [`marginRight`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-marginRight.html) and [`marginLeft`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-marginLeft.html).

```csharp
public static T SetMarginX<T>(this T element, StyleLength value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleLength

The horizontal margin to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetMarginY\<T\>\(T, StyleLength\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetMarginY__1___0_UnityEngine_UIElements_StyleLength_}

Sets [`marginTop`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-marginTop.html) and [`marginBottom`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-marginBottom.html).

```csharp
public static T SetMarginY<T>(this T element, StyleLength value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleLength

The vertical margin to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetMaxHeight\<T\>\(T, StyleLength\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetMaxHeight__1___0_UnityEngine_UIElements_StyleLength_}

Sets [`maxHeight`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-maxHeight.html).

```csharp
public static T SetMaxHeight<T>(this T element, StyleLength value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleLength

The maximum height to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetMaxSize\<T\>\(T, StyleLength\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetMaxSize__1___0_UnityEngine_UIElements_StyleLength_}

Sets [`maxWidth`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-maxWidth.html) and [`maxHeight`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-maxHeight.html).

```csharp
public static T SetMaxSize<T>(this T element, StyleLength value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleLength

The maximum size to apply to both width and height.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetMaxSize\<T\>\(T, StyleLength?, StyleLength?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetMaxSize__1___0_System_Nullable_UnityEngine_UIElements_StyleLength__System_Nullable_UnityEngine_UIElements_StyleLength__}

Sets [`maxWidth`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-maxWidth.html) and [`maxHeight`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-maxHeight.html).

```csharp
public static T SetMaxSize<T>(this T element, StyleLength? maxWidth = null, StyleLength? maxHeight = null) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`maxWidth` StyleLength?

The maximum width to set, or <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> to leave unchanged.

`maxHeight` StyleLength?

The maximum height to set, or <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> to leave unchanged.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetMaxWidth\<T\>\(T, StyleLength\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetMaxWidth__1___0_UnityEngine_UIElements_StyleLength_}

Sets [`maxWidth`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-maxWidth.html).

```csharp
public static T SetMaxWidth<T>(this T element, StyleLength value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleLength

The maximum width to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetMinHeight\<T\>\(T, StyleLength\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetMinHeight__1___0_UnityEngine_UIElements_StyleLength_}

Sets [`minHeight`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-minHeight.html).

```csharp
public static T SetMinHeight<T>(this T element, StyleLength value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleLength

The minimum height to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetMinSize\<T\>\(T, StyleLength\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetMinSize__1___0_UnityEngine_UIElements_StyleLength_}

Sets [`minWidth`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-minWidth.html) and [`minHeight`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-minHeight.html).

```csharp
public static T SetMinSize<T>(this T element, StyleLength value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleLength

The minimum size to apply to both width and height.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetMinSize\<T\>\(T, StyleLength?, StyleLength?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetMinSize__1___0_System_Nullable_UnityEngine_UIElements_StyleLength__System_Nullable_UnityEngine_UIElements_StyleLength__}

Sets [`minWidth`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-minWidth.html) and [`minHeight`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-minHeight.html).

```csharp
public static T SetMinSize<T>(this T element, StyleLength? minWidth = null, StyleLength? minHeight = null) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`minWidth` StyleLength?

The minimum width to set, or <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> to leave unchanged.

`minHeight` StyleLength?

The minimum height to set, or <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> to leave unchanged.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetMinWidth\<T\>\(T, StyleLength\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetMinWidth__1___0_UnityEngine_UIElements_StyleLength_}

Sets [`minWidth`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-minWidth.html).

```csharp
public static T SetMinWidth<T>(this T element, StyleLength value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleLength

The minimum width to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetName\<T\>\(T, string\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetName__1___0_System_String_}

Sets [`name`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-name.html).

```csharp
public static T SetName<T>(this T element, string value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` [string](https://learn.microsoft.com/dotnet/api/system.string)

The name to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetNormalUnityFontStyleAndWeight\<T\>\(T\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetNormalUnityFontStyleAndWeight__1___0_}

Sets [`unityFontStyleAndWeight`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-unityFontStyleAndWeight.html) to [`Normal`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/FontStyle.Normal.html), removing bold and italic.

```csharp
public static T SetNormalUnityFontStyleAndWeight<T>(this T element) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Sets the value unconditionally, regardless of any current bold or italic style.

### SetOpacity\<T\>\(T, StyleFloat\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetOpacity__1___0_UnityEngine_UIElements_StyleFloat_}

Sets [`opacity`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-opacity.html).

```csharp
public static T SetOpacity<T>(this T element, StyleFloat value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleFloat

The opacity to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetOverflow\<T\>\(T, StyleEnum\<Overflow\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetOverflow__1___0_UnityEngine_UIElements_StyleEnum_UnityEngine_UIElements_Overflow__}

Sets [`overflow`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-overflow.html).

```csharp
public static T SetOverflow<T>(this T element, StyleEnum<Overflow> value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleEnum\<Overflow\>

The overflow behavior to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetOverflow\<T\>\(T, Overflow\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetOverflow__1___0_UnityEngine_UIElements_Overflow_}

Sets [`overflow`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-overflow.html).

```csharp
public static T SetOverflow<T>(this T element, Overflow value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` Overflow

The overflow behavior to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetPadding\<T\>\(T, StyleLength\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetPadding__1___0_UnityEngine_UIElements_StyleLength_}

Sets [`paddingTop`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-paddingTop.html), [`paddingRight`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-paddingRight.html),
[`paddingBottom`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-paddingBottom.html) and [`paddingLeft`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-paddingLeft.html).

```csharp
public static T SetPadding<T>(this T element, StyleLength value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleLength

The padding to apply to all sides.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetPadding\<T\>\(T, StyleLength?, StyleLength?, StyleLength?, StyleLength?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetPadding__1___0_System_Nullable_UnityEngine_UIElements_StyleLength__System_Nullable_UnityEngine_UIElements_StyleLength__System_Nullable_UnityEngine_UIElements_StyleLength__System_Nullable_UnityEngine_UIElements_StyleLength__}

Sets [`paddingTop`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-paddingTop.html), [`paddingRight`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-paddingRight.html),
[`paddingBottom`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-paddingBottom.html) and [`paddingLeft`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-paddingLeft.html).

```csharp
public static T SetPadding<T>(this T element, StyleLength? top = null, StyleLength? right = null, StyleLength? bottom = null, StyleLength? left = null) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`top` StyleLength?

The top padding, or <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> to leave unchanged.

`right` StyleLength?

The right padding, or <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> to leave unchanged.

`bottom` StyleLength?

The bottom padding, or <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> to leave unchanged.

`left` StyleLength?

The left padding, or <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> to leave unchanged.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Positional arguments follow the order top, right, bottom, left, so
<code>SetPadding(8, 4)</code> sets the top and the right side, not the vertical and horizontal pairs.
Name the arguments, or use [`VisualElementExtensions.SetPaddingY<T>`](Aspid.FastTools.UIElements.VisualElementExtensions.md#Aspid_FastTools_UIElements_VisualElementExtensions_SetPaddingY__1___0_UnityEngine_UIElements_StyleLength_) and [`VisualElementExtensions.SetPaddingX<T>`](Aspid.FastTools.UIElements.VisualElementExtensions.md#Aspid_FastTools_UIElements_VisualElementExtensions_SetPaddingX__1___0_UnityEngine_UIElements_StyleLength_) for pairs.

### SetPaddingBottom\<T\>\(T, StyleLength\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetPaddingBottom__1___0_UnityEngine_UIElements_StyleLength_}

Sets [`paddingBottom`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-paddingBottom.html).

```csharp
public static T SetPaddingBottom<T>(this T element, StyleLength value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleLength

The bottom padding to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetPaddingLeft\<T\>\(T, StyleLength\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetPaddingLeft__1___0_UnityEngine_UIElements_StyleLength_}

Sets [`paddingLeft`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-paddingLeft.html).

```csharp
public static T SetPaddingLeft<T>(this T element, StyleLength value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleLength

The left padding to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetPaddingRight\<T\>\(T, StyleLength\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetPaddingRight__1___0_UnityEngine_UIElements_StyleLength_}

Sets [`paddingRight`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-paddingRight.html).

```csharp
public static T SetPaddingRight<T>(this T element, StyleLength value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleLength

The right padding to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetPaddingTop\<T\>\(T, StyleLength\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetPaddingTop__1___0_UnityEngine_UIElements_StyleLength_}

Sets [`paddingTop`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-paddingTop.html).

```csharp
public static T SetPaddingTop<T>(this T element, StyleLength value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleLength

The top padding to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetPaddingX\<T\>\(T, StyleLength\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetPaddingX__1___0_UnityEngine_UIElements_StyleLength_}

Sets [`paddingRight`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-paddingRight.html) and [`paddingLeft`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-paddingLeft.html).

```csharp
public static T SetPaddingX<T>(this T element, StyleLength value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleLength

The horizontal padding to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetPaddingY\<T\>\(T, StyleLength\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetPaddingY__1___0_UnityEngine_UIElements_StyleLength_}

Sets [`paddingTop`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-paddingTop.html) and [`paddingBottom`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-paddingBottom.html).

```csharp
public static T SetPaddingY<T>(this T element, StyleLength value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleLength

The vertical padding to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetPickingMode\<T\>\(T, PickingMode\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetPickingMode__1___0_UnityEngine_UIElements_PickingMode_}

Sets [`pickingMode`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-pickingMode.html).

```csharp
public static T SetPickingMode<T>(this T element, PickingMode value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` PickingMode

The picking mode to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetPosition\<T\>\(T, StyleEnum\<Position\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetPosition__1___0_UnityEngine_UIElements_StyleEnum_UnityEngine_UIElements_Position__}

Sets [`position`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-position.html).

```csharp
public static T SetPosition<T>(this T element, StyleEnum<Position> value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleEnum\<Position\>

The position type to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetPosition\<T\>\(T, Position\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetPosition__1___0_UnityEngine_UIElements_Position_}

Sets [`position`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-position.html).

```csharp
public static T SetPosition<T>(this T element, Position value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` Position

The position type to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetRight\<T\>\(T, StyleLength\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetRight__1___0_UnityEngine_UIElements_StyleLength_}

Sets [`right`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-right.html).

```csharp
public static T SetRight<T>(this T element, StyleLength value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleLength

The right offset to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetRotate\<T\>\(T, StyleRotate\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetRotate__1___0_UnityEngine_UIElements_StyleRotate_}

Sets [`rotate`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-rotate.html).

```csharp
public static T SetRotate<T>(this T element, StyleRotate value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleRotate

The rotation to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetRowGap\<T\>\(T, StyleLength\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetRowGap__1___0_UnityEngine_UIElements_StyleLength_}

Sets [`rowGap`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-rowGap.html).

```csharp
public static T SetRowGap<T>(this T element, StyleLength value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleLength

The vertical space between rows.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Available in Unity 6000.7 and newer.

### SetScale\<T\>\(T, StyleScale\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetScale__1___0_UnityEngine_UIElements_StyleScale_}

Sets [`scale`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-scale.html).

```csharp
public static T SetScale<T>(this T element, StyleScale value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleScale

The scale transformation to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetSize\<T\>\(T, StyleLength\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetSize__1___0_UnityEngine_UIElements_StyleLength_}

Sets [`width`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-width.html) and [`height`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-height.html).

```csharp
public static T SetSize<T>(this T element, StyleLength value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleLength

The size to apply to both width and height.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetSize\<T\>\(T, StyleLength?, StyleLength?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetSize__1___0_System_Nullable_UnityEngine_UIElements_StyleLength__System_Nullable_UnityEngine_UIElements_StyleLength__}

Sets [`width`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-width.html) and [`height`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-height.html).

```csharp
public static T SetSize<T>(this T element, StyleLength? width = null, StyleLength? height = null) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`width` StyleLength?

The width to set, or <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> to leave unchanged.

`height` StyleLength?

The height to set, or <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> to leave unchanged.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetTextOverflow\<T\>\(T, StyleEnum\<TextOverflow\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetTextOverflow__1___0_UnityEngine_UIElements_StyleEnum_UnityEngine_UIElements_TextOverflow__}

Sets [`textOverflow`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-textOverflow.html).

```csharp
public static T SetTextOverflow<T>(this T element, StyleEnum<TextOverflow> value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleEnum\<TextOverflow\>

The text overflow mode to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetTextOverflow\<T\>\(T, TextOverflow\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetTextOverflow__1___0_UnityEngine_UIElements_TextOverflow_}

Sets [`textOverflow`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-textOverflow.html).

```csharp
public static T SetTextOverflow<T>(this T element, TextOverflow value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` TextOverflow

The text overflow mode to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetTextShadow\<T\>\(T, StyleTextShadow\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetTextShadow__1___0_UnityEngine_UIElements_StyleTextShadow_}

Sets [`textShadow`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-textShadow.html).

```csharp
public static T SetTextShadow<T>(this T element, StyleTextShadow value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleTextShadow

The text shadow to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetTooltip\<T\>\(T, string\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetTooltip__1___0_System_String_}

Sets [`tooltip`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-tooltip.html).

```csharp
public static T SetTooltip<T>(this T element, string value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` [string](https://learn.microsoft.com/dotnet/api/system.string)

The tooltip text to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetTop\<T\>\(T, StyleLength\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetTop__1___0_UnityEngine_UIElements_StyleLength_}

Sets [`top`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-top.html).

```csharp
public static T SetTop<T>(this T element, StyleLength value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleLength

The top offset to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetTransformOrigin\<T\>\(T, StyleTransformOrigin\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetTransformOrigin__1___0_UnityEngine_UIElements_StyleTransformOrigin_}

Sets [`transformOrigin`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-transformOrigin.html).

```csharp
public static T SetTransformOrigin<T>(this T element, StyleTransformOrigin value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleTransformOrigin

The transform origin to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetTransitionDelay\<T\>\(T, StyleList\<TimeValue\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetTransitionDelay__1___0_UnityEngine_UIElements_StyleList_UnityEngine_UIElements_TimeValue__}

Sets [`transitionDelay`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-transitionDelay.html).

```csharp
public static T SetTransitionDelay<T>(this T element, StyleList<TimeValue> value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleList\<TimeValue\>

The transition delays to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetTransitionDuration\<T\>\(T, StyleList\<TimeValue\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetTransitionDuration__1___0_UnityEngine_UIElements_StyleList_UnityEngine_UIElements_TimeValue__}

Sets [`transitionDuration`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-transitionDuration.html).

```csharp
public static T SetTransitionDuration<T>(this T element, StyleList<TimeValue> value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleList\<TimeValue\>

The transition durations to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetTransitionProperty\<T\>\(T, StyleList\<StylePropertyName\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetTransitionProperty__1___0_UnityEngine_UIElements_StyleList_UnityEngine_UIElements_StylePropertyName__}

Sets [`transitionProperty`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-transitionProperty.html).

```csharp
public static T SetTransitionProperty<T>(this T element, StyleList<StylePropertyName> value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleList\<StylePropertyName\>

The transition properties to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetTransitionTimingFunction\<T\>\(T, StyleList\<EasingFunction\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetTransitionTimingFunction__1___0_UnityEngine_UIElements_StyleList_UnityEngine_UIElements_EasingFunction__}

Sets [`transitionTimingFunction`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-transitionTimingFunction.html).

```csharp
public static T SetTransitionTimingFunction<T>(this T element, StyleList<EasingFunction> value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleList\<EasingFunction\>

The transition timing functions to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetTranslate\<T\>\(T, StyleTranslate\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetTranslate__1___0_UnityEngine_UIElements_StyleTranslate_}

Sets [`translate`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-translate.html).

```csharp
public static T SetTranslate<T>(this T element, StyleTranslate value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleTranslate

The translation to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetUnityBackgroundImageTintColor\<T\>\(T, StyleColor\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetUnityBackgroundImageTintColor__1___0_UnityEngine_UIElements_StyleColor_}

Sets [`unityBackgroundImageTintColor`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-unityBackgroundImageTintColor.html).

```csharp
public static T SetUnityBackgroundImageTintColor<T>(this T element, StyleColor value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleColor

The background image tint color to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetUnityBackgroundImageTintColor\<T\>\(T, string\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetUnityBackgroundImageTintColor__1___0_System_String_}

Sets the background image tint color from an HTML color string.

```csharp
public static T SetUnityBackgroundImageTintColor<T>(this T element, string value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` [string](https://learn.microsoft.com/dotnet/api/system.string)

The HTML color string, such as <code>#FF0000</code> or <code>red</code>.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Logs a warning and leaves the element unchanged when <code class="paramref">value</code> cannot be parsed.

### SetUnityEditorTextRenderingMode\<T\>\(T, StyleEnum\<EditorTextRenderingMode\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetUnityEditorTextRenderingMode__1___0_UnityEngine_UIElements_StyleEnum_UnityEngine_UIElements_EditorTextRenderingMode__}

Sets [`unityEditorTextRenderingMode`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-unityEditorTextRenderingMode.html).

```csharp
public static T SetUnityEditorTextRenderingMode<T>(this T element, StyleEnum<EditorTextRenderingMode> value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleEnum\<EditorTextRenderingMode\>

The editor text rendering mode to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetUnityEditorTextRenderingMode\<T\>\(T, EditorTextRenderingMode\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetUnityEditorTextRenderingMode__1___0_UnityEngine_UIElements_EditorTextRenderingMode_}

Sets [`unityEditorTextRenderingMode`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-unityEditorTextRenderingMode.html).

```csharp
public static T SetUnityEditorTextRenderingMode<T>(this T element, EditorTextRenderingMode value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` EditorTextRenderingMode

The editor text rendering mode to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetUnityFont\<T\>\(T, StyleFont\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetUnityFont__1___0_UnityEngine_UIElements_StyleFont_}

Sets [`unityFont`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-unityFont.html).

```csharp
public static T SetUnityFont<T>(this T element, StyleFont value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleFont

The font to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetUnityFontDefinition\<T\>\(T, StyleFontDefinition\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetUnityFontDefinition__1___0_UnityEngine_UIElements_StyleFontDefinition_}

Sets [`unityFontDefinition`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-unityFontDefinition.html).

```csharp
public static T SetUnityFontDefinition<T>(this T element, StyleFontDefinition value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleFontDefinition

The font definition to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetUnityFontStyleAndWeight\<T\>\(T, StyleEnum\<FontStyle\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetUnityFontStyleAndWeight__1___0_UnityEngine_UIElements_StyleEnum_UnityEngine_FontStyle__}

Sets [`unityFontStyleAndWeight`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-unityFontStyleAndWeight.html).

```csharp
public static T SetUnityFontStyleAndWeight<T>(this T element, StyleEnum<FontStyle> value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleEnum\<FontStyle\>

The font style and weight to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetUnityFontStyleAndWeight\<T\>\(T, FontStyle\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetUnityFontStyleAndWeight__1___0_UnityEngine_FontStyle_}

Sets [`unityFontStyleAndWeight`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-unityFontStyleAndWeight.html).

```csharp
public static T SetUnityFontStyleAndWeight<T>(this T element, FontStyle value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` FontStyle

The font style and weight to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetUnityMaterial\<T\>\(T, StyleMaterialDefinition\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetUnityMaterial__1___0_UnityEngine_UIElements_StyleMaterialDefinition_}

Sets [`unityMaterial`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-unityMaterial.html).

```csharp
public static T SetUnityMaterial<T>(this T element, StyleMaterialDefinition value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleMaterialDefinition

The material to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Available in Unity 6000.3 and newer.

### SetUnityOverflowClipBox\<T\>\(T, StyleEnum\<OverflowClipBox\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetUnityOverflowClipBox__1___0_UnityEngine_UIElements_StyleEnum_UnityEngine_UIElements_OverflowClipBox__}

Sets [`unityOverflowClipBox`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-unityOverflowClipBox.html).

```csharp
public static T SetUnityOverflowClipBox<T>(this T element, StyleEnum<OverflowClipBox> value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleEnum\<OverflowClipBox\>

The overflow clip box to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetUnityOverflowClipBox\<T\>\(T, OverflowClipBox\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetUnityOverflowClipBox__1___0_UnityEngine_UIElements_OverflowClipBox_}

Sets [`unityOverflowClipBox`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-unityOverflowClipBox.html).

```csharp
public static T SetUnityOverflowClipBox<T>(this T element, OverflowClipBox value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` OverflowClipBox

The overflow clip box to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetUnityParagraphSpacing\<T\>\(T, StyleLength\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetUnityParagraphSpacing__1___0_UnityEngine_UIElements_StyleLength_}

Sets [`unityParagraphSpacing`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-unityParagraphSpacing.html).

```csharp
public static T SetUnityParagraphSpacing<T>(this T element, StyleLength value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleLength

The paragraph spacing to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetUnitySlice\<T\>\(T, StyleInt\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetUnitySlice__1___0_UnityEngine_UIElements_StyleInt_}

Sets [`unitySliceTop`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-unitySliceTop.html), [`unitySliceRight`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-unitySliceRight.html),
[`unitySliceBottom`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-unitySliceBottom.html) and [`unitySliceLeft`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-unitySliceLeft.html).

```csharp
public static T SetUnitySlice<T>(this T element, StyleInt value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleInt

The slice width to apply to all sides.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetUnitySlice\<T\>\(T, StyleInt?, StyleInt?, StyleInt?, StyleInt?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetUnitySlice__1___0_System_Nullable_UnityEngine_UIElements_StyleInt__System_Nullable_UnityEngine_UIElements_StyleInt__System_Nullable_UnityEngine_UIElements_StyleInt__System_Nullable_UnityEngine_UIElements_StyleInt__}

Sets [`unitySliceTop`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-unitySliceTop.html), [`unitySliceRight`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-unitySliceRight.html),
[`unitySliceBottom`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-unitySliceBottom.html) and [`unitySliceLeft`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-unitySliceLeft.html).

```csharp
public static T SetUnitySlice<T>(this T element, StyleInt? top = null, StyleInt? right = null, StyleInt? bottom = null, StyleInt? left = null) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`top` StyleInt?

The top slice width, or <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> to leave unchanged.

`right` StyleInt?

The right slice width, or <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> to leave unchanged.

`bottom` StyleInt?

The bottom slice width, or <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> to leave unchanged.

`left` StyleInt?

The left slice width, or <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> to leave unchanged.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetUnitySliceBottom\<T\>\(T, StyleInt\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetUnitySliceBottom__1___0_UnityEngine_UIElements_StyleInt_}

Sets [`unitySliceBottom`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-unitySliceBottom.html).

```csharp
public static T SetUnitySliceBottom<T>(this T element, StyleInt value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleInt

The bottom slice width to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetUnitySliceLeft\<T\>\(T, StyleInt\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetUnitySliceLeft__1___0_UnityEngine_UIElements_StyleInt_}

Sets [`unitySliceLeft`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-unitySliceLeft.html).

```csharp
public static T SetUnitySliceLeft<T>(this T element, StyleInt value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleInt

The left slice width to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetUnitySliceRight\<T\>\(T, StyleInt\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetUnitySliceRight__1___0_UnityEngine_UIElements_StyleInt_}

Sets [`unitySliceRight`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-unitySliceRight.html).

```csharp
public static T SetUnitySliceRight<T>(this T element, StyleInt value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleInt

The right slice width to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetUnitySliceScale\<T\>\(T, StyleFloat\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetUnitySliceScale__1___0_UnityEngine_UIElements_StyleFloat_}

Sets [`unitySliceScale`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-unitySliceScale.html).

```csharp
public static T SetUnitySliceScale<T>(this T element, StyleFloat value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleFloat

The slice scale to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetUnitySliceTop\<T\>\(T, StyleInt\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetUnitySliceTop__1___0_UnityEngine_UIElements_StyleInt_}

Sets [`unitySliceTop`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-unitySliceTop.html).

```csharp
public static T SetUnitySliceTop<T>(this T element, StyleInt value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleInt

The top slice width to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetUnitySliceType\<T\>\(T, StyleEnum\<SliceType\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetUnitySliceType__1___0_UnityEngine_UIElements_StyleEnum_UnityEngine_UIElements_SliceType__}

Sets [`unitySliceType`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-unitySliceType.html).

```csharp
public static T SetUnitySliceType<T>(this T element, StyleEnum<SliceType> value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleEnum\<SliceType\>

The slice type to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetUnitySliceType\<T\>\(T, SliceType\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetUnitySliceType__1___0_UnityEngine_UIElements_SliceType_}

Sets [`unitySliceType`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-unitySliceType.html).

```csharp
public static T SetUnitySliceType<T>(this T element, SliceType value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` SliceType

The slice type to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetUnitySliceX\<T\>\(T, StyleInt\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetUnitySliceX__1___0_UnityEngine_UIElements_StyleInt_}

Sets [`unitySliceRight`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-unitySliceRight.html) and [`unitySliceLeft`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-unitySliceLeft.html).

```csharp
public static T SetUnitySliceX<T>(this T element, StyleInt value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleInt

The horizontal slice width to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetUnitySliceY\<T\>\(T, StyleInt\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetUnitySliceY__1___0_UnityEngine_UIElements_StyleInt_}

Sets [`unitySliceTop`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-unitySliceTop.html) and [`unitySliceBottom`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-unitySliceBottom.html).

```csharp
public static T SetUnitySliceY<T>(this T element, StyleInt value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleInt

The vertical slice width to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetUnityTextAlign\<T\>\(T, StyleEnum\<TextAnchor\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetUnityTextAlign__1___0_UnityEngine_UIElements_StyleEnum_UnityEngine_TextAnchor__}

Sets [`unityTextAlign`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-unityTextAlign.html).

```csharp
public static T SetUnityTextAlign<T>(this T element, StyleEnum<TextAnchor> value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleEnum\<TextAnchor\>

The text alignment to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetUnityTextAlign\<T\>\(T, TextAnchor\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetUnityTextAlign__1___0_UnityEngine_TextAnchor_}

Sets [`unityTextAlign`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-unityTextAlign.html).

```csharp
public static T SetUnityTextAlign<T>(this T element, TextAnchor value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` TextAnchor

The text alignment to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetUnityTextAutoSize\<T\>\(T, StyleTextAutoSize\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetUnityTextAutoSize__1___0_UnityEngine_UIElements_StyleTextAutoSize_}

Sets [`unityTextAutoSize`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-unityTextAutoSize.html).

```csharp
public static T SetUnityTextAutoSize<T>(this T element, StyleTextAutoSize value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleTextAutoSize

The text auto size settings to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Available in Unity 6000.2 and newer.

### SetUnityTextGenerator\<T\>\(T, StyleEnum\<TextGeneratorType\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetUnityTextGenerator__1___0_UnityEngine_UIElements_StyleEnum_UnityEngine_TextGeneratorType__}

Sets [`unityTextGenerator`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-unityTextGenerator.html).

```csharp
public static T SetUnityTextGenerator<T>(this T element, StyleEnum<TextGeneratorType> value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleEnum\<TextGeneratorType\>

The text generator type to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetUnityTextGenerator\<T\>\(T, TextGeneratorType\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetUnityTextGenerator__1___0_UnityEngine_TextGeneratorType_}

Sets [`unityTextGenerator`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-unityTextGenerator.html).

```csharp
public static T SetUnityTextGenerator<T>(this T element, TextGeneratorType value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` TextGeneratorType

The text generator type to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetUnityTextOutlineColor\<T\>\(T, StyleColor\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetUnityTextOutlineColor__1___0_UnityEngine_UIElements_StyleColor_}

Sets [`unityTextOutlineColor`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-unityTextOutlineColor.html).

```csharp
public static T SetUnityTextOutlineColor<T>(this T element, StyleColor value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleColor

The text outline color to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetUnityTextOutlineColor\<T\>\(T, string\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetUnityTextOutlineColor__1___0_System_String_}

Sets the text outline color from an HTML color string.

```csharp
public static T SetUnityTextOutlineColor<T>(this T element, string value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` [string](https://learn.microsoft.com/dotnet/api/system.string)

The HTML color string, such as <code>#FF0000</code> or <code>red</code>.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Logs a warning and leaves the element unchanged when <code class="paramref">value</code> cannot be parsed.

### SetUnityTextOutlineWidth\<T\>\(T, StyleFloat\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetUnityTextOutlineWidth__1___0_UnityEngine_UIElements_StyleFloat_}

Sets [`unityTextOutlineWidth`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-unityTextOutlineWidth.html).

```csharp
public static T SetUnityTextOutlineWidth<T>(this T element, StyleFloat value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleFloat

The text outline width to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetUnityTextOverflowPosition\<T\>\(T, StyleEnum\<TextOverflowPosition\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetUnityTextOverflowPosition__1___0_UnityEngine_UIElements_StyleEnum_UnityEngine_UIElements_TextOverflowPosition__}

Sets [`unityTextOverflowPosition`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-unityTextOverflowPosition.html).

```csharp
public static T SetUnityTextOverflowPosition<T>(this T element, StyleEnum<TextOverflowPosition> value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleEnum\<TextOverflowPosition\>

The text overflow position to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetUnityTextOverflowPosition\<T\>\(T, TextOverflowPosition\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetUnityTextOverflowPosition__1___0_UnityEngine_UIElements_TextOverflowPosition_}

Sets [`unityTextOverflowPosition`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-unityTextOverflowPosition.html).

```csharp
public static T SetUnityTextOverflowPosition<T>(this T element, TextOverflowPosition value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` TextOverflowPosition

The text overflow position to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetUsageHints\<T\>\(T, UsageHints\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetUsageHints__1___0_UnityEngine_UIElements_UsageHints_}

Sets [`usageHints`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-usageHints.html).

```csharp
public static T SetUsageHints<T>(this T element, UsageHints value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` UsageHints

The usage hints to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Unity recommends setting the hints before the element is added to a panel.
Changing them afterward does not throw, but triggers a render-hints update.

### SetUserData\<T\>\(T, object\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetUserData__1___0_System_Object_}

Sets [`userData`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-userData.html).

```csharp
public static T SetUserData<T>(this T element, object value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` [object](https://learn.microsoft.com/dotnet/api/system.object)

The user data to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetViewDataKey\<T\>\(T, string\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetViewDataKey__1___0_System_String_}

Sets [`viewDataKey`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-viewDataKey.html).

```csharp
public static T SetViewDataKey<T>(this T element, string value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` [string](https://learn.microsoft.com/dotnet/api/system.string)

The view data key to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetVisibility\<T\>\(T, StyleEnum\<Visibility\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetVisibility__1___0_UnityEngine_UIElements_StyleEnum_UnityEngine_UIElements_Visibility__}

Sets [`visibility`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-visibility.html).

```csharp
public static T SetVisibility<T>(this T element, StyleEnum<Visibility> value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleEnum\<Visibility\>

The visibility to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetVisibility\<T\>\(T, Visibility\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetVisibility__1___0_UnityEngine_UIElements_Visibility_}

Sets [`visibility`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-visibility.html).

```csharp
public static T SetVisibility<T>(this T element, Visibility value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` Visibility

The visibility to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetVisible\<T\>\(T, bool\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetVisible__1___0_System_Boolean_}

Sets [`visible`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement-visible.html).

```csharp
public static T SetVisible<T>(this T element, bool value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the element is rendered.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetWhiteSpace\<T\>\(T, StyleEnum\<WhiteSpace\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetWhiteSpace__1___0_UnityEngine_UIElements_StyleEnum_UnityEngine_UIElements_WhiteSpace__}

Sets [`whiteSpace`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-whiteSpace.html).

```csharp
public static T SetWhiteSpace<T>(this T element, StyleEnum<WhiteSpace> value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleEnum\<WhiteSpace\>

The white-space mode to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetWhiteSpace\<T\>\(T, WhiteSpace\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetWhiteSpace__1___0_UnityEngine_UIElements_WhiteSpace_}

Sets [`whiteSpace`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-whiteSpace.html).

```csharp
public static T SetWhiteSpace<T>(this T element, WhiteSpace value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` WhiteSpace

The white-space mode to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetWidth\<T\>\(T, StyleLength\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetWidth__1___0_UnityEngine_UIElements_StyleLength_}

Sets [`width`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-width.html).

```csharp
public static T SetWidth<T>(this T element, StyleLength value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleLength

The width to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetWordSpacing\<T\>\(T, StyleLength\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetWordSpacing__1___0_UnityEngine_UIElements_StyleLength_}

Sets [`wordSpacing`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-wordSpacing.html).

```csharp
public static T SetWordSpacing<T>(this T element, StyleLength value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleLength

The word spacing to set.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### SetZIndex\<T\>\(T, StyleInt\) {#Aspid_FastTools_UIElements_VisualElementExtensions_SetZIndex__1___0_UnityEngine_UIElements_StyleInt_}

Sets [`zIndex`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.IStyle-zIndex.html).

```csharp
public static T SetZIndex<T>(this T element, StyleInt value) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`value` StyleInt

The stacking order within the current stacking context, or [`Auto`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.StyleKeyword.Auto.html).

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

Available in Unity 6000.7 and newer.

### ToggleClass\<T\>\(T, string?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_ToggleClass__1___0_System_String_}

Adds the USS class when it is absent and removes it when it is present.

```csharp
public static T ToggleClass<T>(this T element, string? className) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`className` [string](https://learn.microsoft.com/dotnet/api/system.string)?

The USS class name to toggle; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> leaves the element unchanged.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### ToggleClassIf\<T\>\(T, bool, string?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_ToggleClassIf__1___0_System_Boolean_System_String_}

Conditionally adds the USS class when it is absent and removes it when it is present.

```csharp
public static T ToggleClassIf<T>(this T element, bool condition, string? className) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`className` [string](https://learn.microsoft.com/dotnet/api/system.string)?

The USS class name to toggle; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> leaves the element unchanged.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### ToggleClasses\<T\>\(T, params string?\[\]?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_ToggleClasses__1___0_System_String___}

Adds each USS class of an array when it is absent and removes it when it is present.

```csharp
public static T ToggleClasses<T>(this T element, params string?[]? classNames) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`classNames` [string](https://learn.microsoft.com/dotnet/api/system.string)?\[\]?

The USS class names to toggle; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### ToggleClasses\<T\>\(T, List\<string\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_ToggleClasses__1___0_System_Collections_Generic_List_System_String__}

Adds each USS class of a list when it is absent and removes it when it is present.

```csharp
public static T ToggleClasses<T>(this T element, List<string>? classNames) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`classNames` [List](https://learn.microsoft.com/dotnet/api/system.collections.generic.list-1)\<[string](https://learn.microsoft.com/dotnet/api/system.string)\>?

The USS class names to toggle; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### ToggleClasses\<T\>\(T, IEnumerable\<string?\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_ToggleClasses__1___0_System_Collections_Generic_IEnumerable_System_String__}

Adds each USS class of an enumerable when it is absent and removes it when it is present.

```csharp
public static T ToggleClasses<T>(this T element, IEnumerable<string?>? classNames) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`classNames` [IEnumerable](https://learn.microsoft.com/dotnet/api/system.collections.generic.ienumerable-1)\<[string](https://learn.microsoft.com/dotnet/api/system.string)?\>?

The USS class names to toggle; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

<code class="paramref">classNames</code> is copied before the first change, so it may read
[`GetClasses`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement.GetClasses.html) of this element, directly or through a LINQ query.

### ToggleClasses\<T\>\(T, ReadOnlySpan\<string\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_ToggleClasses__1___0_System_ReadOnlySpan_System_String__}

Adds each USS class of a read-only span when it is absent and removes it when it is present.

```csharp
public static T ToggleClasses<T>(this T element, ReadOnlySpan<string> classNames) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`classNames` [ReadOnlySpan](https://learn.microsoft.com/dotnet/api/system.readonlyspan-1)\<[string](https://learn.microsoft.com/dotnet/api/system.string)\>

The USS class names to toggle; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### ToggleClassesIf\<T\>\(T, bool, params string?\[\]?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_ToggleClassesIf__1___0_System_Boolean_System_String___}

Conditionally adds each USS class of an array when it is absent and removes it when it is present.

```csharp
public static T ToggleClassesIf<T>(this T element, bool condition, params string?[]? classNames) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`classNames` [string](https://learn.microsoft.com/dotnet/api/system.string)?\[\]?

The USS class names to toggle; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### ToggleClassesIf\<T\>\(T, bool, List\<string\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_ToggleClassesIf__1___0_System_Boolean_System_Collections_Generic_List_System_String__}

Conditionally adds each USS class of a list when it is absent and removes it when it is present.

```csharp
public static T ToggleClassesIf<T>(this T element, bool condition, List<string>? classNames) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`classNames` [List](https://learn.microsoft.com/dotnet/api/system.collections.generic.list-1)\<[string](https://learn.microsoft.com/dotnet/api/system.string)\>?

The USS class names to toggle; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

### ToggleClassesIf\<T\>\(T, bool, IEnumerable\<string?\>?\) {#Aspid_FastTools_UIElements_VisualElementExtensions_ToggleClassesIf__1___0_System_Boolean_System_Collections_Generic_IEnumerable_System_String__}

Conditionally adds each USS class of an enumerable when it is absent and removes it when it is present.

```csharp
public static T ToggleClassesIf<T>(this T element, bool condition, IEnumerable<string?>? classNames) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`classNames` [IEnumerable](https://learn.microsoft.com/dotnet/api/system.collections.generic.ienumerable-1)\<[string](https://learn.microsoft.com/dotnet/api/system.string)?\>?

The USS class names to toggle; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

#### Remarks

<code class="paramref">classNames</code> is copied before the first change, so it may read
[`GetClasses`](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/UIElements.VisualElement.GetClasses.html) of this element, directly or through a LINQ query.

### ToggleClassesIf\<T\>\(T, bool, ReadOnlySpan\<string\>\) {#Aspid_FastTools_UIElements_VisualElementExtensions_ToggleClassesIf__1___0_System_Boolean_System_ReadOnlySpan_System_String__}

Conditionally adds each USS class of a read-only span when it is absent and removes it when it is present.

```csharp
public static T ToggleClassesIf<T>(this T element, bool condition, ReadOnlySpan<string> classNames) where T : VisualElement
```

#### Parameters

`element` T

The element to modify.

`condition` [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

When <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/bool">true</a>, the operation is performed; otherwise, the element is returned unchanged.

`classNames` [ReadOnlySpan](https://learn.microsoft.com/dotnet/api/system.readonlyspan-1)\<[string](https://learn.microsoft.com/dotnet/api/system.string)\>

The USS class names to toggle; <a href="https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/null">null</a> entries are skipped.

#### Returns

 T

The element, for chaining.

#### Type Parameters

`T` 

The element type.

