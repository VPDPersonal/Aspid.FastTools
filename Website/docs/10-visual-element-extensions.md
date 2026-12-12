# VisualElement Extensions

UI Toolkit interfaces in one call chain — no separate line per property and style.

## Quick start

| Before — Unity API | After — FastTools |
|---|---|
| <pre lang="csharp"><code>var title = new Label("Ability Config");&#10;title.style.fontSize = 14;&#10;&#10;var header = new VisualElement();&#10;header.style.paddingLeft = 12;&#10;header.style.paddingRight = 12;&#10;header.style.paddingTop = 10;&#10;header.style.paddingBottom = 10;&#10;header.Add(title);</code></pre> | <pre lang="csharp"><code>var header = new VisualElement()&#10;    .SetPaddingX(12)&#10;    .SetPaddingY(10)&#10;    .AddChild(new Label("Ability Config")&#10;        .SetFontSize(14));</code></pre> |

Configuration methods return the original element, preserving its type. All extensions except the [Editor extensions](#editor-extensions) also work in a player build.

## Element properties

| Unity | FastTools |
|---|---|
| <code lang="csharp">tooltip = "Mana cost"</code> | <code lang="csharp">SetTooltip("Mana cost")</code> |
| <code lang="csharp">isDelayed = true</code> | <code lang="csharp">SetDelayed(true)</code> |
| <code lang="csharp">bindItem = BindRow</code> | <code lang="csharp">SetBindItem(BindRow)</code> |
| <code lang="csharp">text = "Ability Config"</code> | <code lang="csharp">SetTextSelf("Ability Config")</code> |
| <code lang="csharp">SetEnabled(false)</code> | <code lang="csharp">SetEnabledSelf(false)</code> |

The suffix <code lang="csharp">Self</code> marks a name that Unity uses, or may start to use, for a method that returns <code lang="csharp">void</code>. Such a method takes precedence over an extension, so a chain through it does not compile; the FastTools method returns the element instead.

On Unity 6000.6 and later, <code lang="function">SetTextSelf</code> has more overloads. They set the text through Unity's allocation-free <code lang="csharp">TextElement.SetText</code>, so text that changes every frame needs no <code lang="csharp">ToString()</code>:

```csharp
fps.SetTextSelf(frameCount);             // int, long or ulong
speed.SetTextSelf(velocity, "0.0");      // float with an optional format
title.SetTextSelf(characters);           // ReadOnlySpan<char>
log.SetTextSelf(builder);                // StringBuilder
log.SetTextSelf(buffer, start, length);  // a slice of a char[]
```

While the element is not attached to a panel, they set a string instead: it allocates, and Unity logs no warning. A bare <code lang="csharp">null</code> does not compile on 6000.6; cast it: <code lang="csharp">SetTextSelf((string)null)</code>.

The full list of extensions is in the [API reference](https://vpdpersonal.github.io/Aspid.FastTools/api/Aspid.FastTools.UIElements).

> [!NOTE]
> <code lang="class-name">VisualElementExtensions</code> and <code lang="class-name">INotifyValueChangedExtensions</code> have the same names as classes of <code lang="csharp">UnityEngine.UIElements</code>. Extension calls are not affected; a call through the class name needs the namespace: <code lang="csharp">Aspid.FastTools.UIElements.VisualElementExtensions.SetName(title, "Title")</code>.

## Children

| Unity | FastTools |
|---|---|
| <code lang="csharp">Add(title)</code> | <code lang="csharp">AddChild(title)</code> |
| <code lang="csharp">Insert(0, title)</code> | <code lang="csharp">InsertChild(0, title)</code> |
| <code lang="csharp">Remove(title)</code> | <code lang="csharp">RemoveChild(title)</code> |
| <code lang="csharp">RemoveAt(0)</code> | <code lang="csharp">RemoveChildAt(0)</code> |
| <code lang="csharp">Clear()</code> | <code lang="csharp">ClearChildren()</code> |

These methods return the parent. For multiple elements, use <code lang="function">AddChildren</code>, <code lang="function">InsertChildren</code>, <code lang="function">RemoveChildren</code>.

| Before — Unity API | After — FastTools |
|---|---|
| <pre lang="csharp"><code>if (isFree)&#10;    body.Add(helpBox);</code></pre> | <pre lang="csharp"><code>body.AddChildIf(isFree, helpBox);</code></pre> |

All of these methods have a variant with the suffix <code lang="csharp">If</code>.

## Styles

| Call | Sets |
|---|---|
| <code lang="csharp">SetPadding(8)</code> | every side |
| <code lang="csharp">SetPaddingX(8)</code> | left and right |
| <code lang="csharp">SetPaddingY(8)</code> | top and bottom |
| <code lang="csharp">SetPadding(8, 4)</code> | top and right (order: top, right, bottom, left) |
| <code lang="csharp">SetPadding(top: 8, left: 4)</code> | top and left, keeps the rest |
| <code lang="csharp">SetBorderRadiusTop(6)</code> | both top corners |
| <code lang="csharp">SetSize(24, 16)</code> | <code lang="csharp">width</code> and <code lang="csharp">height</code> |
| <code lang="csharp">SetTop(8)</code> | <code lang="csharp">top</code>, like <code lang="csharp">SetDistance(top: 8)</code> |

Other style methods follow the same pattern. See the [API reference](https://vpdpersonal.github.io/Aspid.FastTools/api/Aspid.FastTools.UIElements.VisualElementExtensions) for the full list.

### Layout and effects in Unity 6.7

Use <code lang="function">SetGap</code> to set the space between children of a flex container. Pass one value for both axes or name each axis as in the example. Use <code lang="function">SetRowGap</code> or <code lang="function">SetColumnGap</code> to change one axis.

```csharp
#if UNITY_6000_7_OR_NEWER
var toolbar = new VisualElement()
    .SetFlexDirection(FlexDirection.Row)
    .SetFlexWrap(Wrap.Wrap)
    .SetGap(row: 8, column: 12);
#endif
```

Use <code lang="function">SetZIndex</code> to change the stacking order of overlapping elements. Higher values stack above lower ones within the same stacking context. <code lang="csharp">StyleKeyword.Auto</code> leaves the element in the ordinary stacking order. Use <code lang="function">SetBoxShadow</code> to draw a shadow that follows the element's box. Use <code lang="csharp">StyleKeyword.Null</code> to clear an inline value and let USS supply it.

Use <code lang="function">SetAnimationNames</code> to assign a list of <code lang="class-name">UIAnimationClip</code> values. Use <code lang="function">SetAnimationDuration</code>, <code lang="function">SetAnimationDelay</code>, <code lang="function">SetAnimationDirection</code>, <code lang="function">SetAnimationIterationCount</code> and <code lang="function">SetAnimationPlayStates</code> to configure the clips. Each setter assigns the entire corresponding list. Keep the order consistent across lists when configuring several clips.

These style setters work on both the element and its <code lang="csharp">style</code>. The existing <code lang="csharp">SetDisplay(DisplayStyle.Grid)</code> also accepts the experimental grid layout value in Unity 6.7.

### Backdrop filters and touch scrolling in Unity 6.6

Use <code lang="function">SetBackdropFilter</code> from Unity 6.6 to apply a <code lang="csharp">StyleList&lt;FilterFunction&gt;</code> to the area behind an element on a Screen Space panel. Use <code lang="function">SetFilter</code> to apply effects to the element itself.

<code lang="function">SetTouchScrollDirection</code> on <code lang="class-name">ScrollView</code> is available starting with Unity 6000.6.7f1. If your code supports earlier patches of Unity 6.6, declare a `versionDefines` entry for Unity with expression `6000.6.7f1` in your assembly definition and guard the call with that define. Unity's `UNITY_6000_6_OR_NEWER` also includes patches that lack this API.

### Colors from strings and assets from Resources

| Before — Unity API | After — FastTools |
|---|---|
| <pre lang="csharp"><code>if (ColorUtility.TryParseHtmlString(&#10;        "#FFC24D", out var color))&#10;    badge.style.color = color;</code></pre> | <pre lang="csharp"><code>badge.SetColor("#FFC24D");</code></pre> |
| <pre lang="csharp"><code>var texture = Resources&#10;    .Load&lt;Texture2D&gt;("UI/Card");&#10;if (texture != null)&#10;    root.style.backgroundImage = texture;</code></pre> | <pre lang="csharp"><code>root.SetBackgroundImageFromResources(&#10;    "UI/Card");</code></pre> |

<code lang="function">SetImage</code>, <code lang="function">SetSprite</code>, <code lang="function">SetVectorImage</code> and the style sheet methods also have a <code lang="csharp">…FromResources</code> variant.

<code lang="function">SetBackgroundImage</code> also takes a <code lang="class-name">Sprite</code> or a <code lang="class-name">VectorImage</code>: <code lang="csharp">icon.SetBackgroundImage(sprite)</code>. To clear the background, pass <code lang="csharp">StyleKeyword.None</code>; a bare <code lang="csharp">null</code> does not compile.

In Unity 6.7, pass a gradient as <code lang="csharp">element.SetBackgroundImage(Background.FromGradient(gradient))</code>. Unity's <code lang="class-name">BackgroundGradient</code> describes the gradient and its color stops.

### Bold and italic

Adding or removing one style preserves the other.

| Call | Effect |
|---|---|
| <code lang="csharp">AddBoldUnityFontStyleAndWeight()</code> | Adds bold |
| <code lang="csharp">RemoveBoldUnityFontStyleAndWeight()</code> | Removes bold |
| <code lang="csharp">AddItalicUnityFontStyleAndWeight()</code> | Adds italic |
| <code lang="csharp">RemoveItalicUnityFontStyleAndWeight()</code> | Removes italic |
| <code lang="csharp">SetNormalUnityFontStyleAndWeight()</code> | Removes both styles |

> [!NOTE]
> The presets read the current value from the element's <code lang="csharp">style</code>, not the resolved style: a weight set in USS counts as <code lang="csharp">Normal</code>.

### Custom USS properties

| Before — Unity API | After — FastTools |
|---|---|
| <pre lang="csharp"><code>if (evt.customStyle.TryGetValue(&#10;        ThemeProperty, out var raw)&#10;    &amp;&amp; Enum.TryParse(raw,&#10;        ignoreCase: true,&#10;        out PreviewTheme theme))&#10;    ApplyTheme(theme);</code></pre> | <pre lang="csharp"><code>if (evt.customStyle.TryGetByEnum(&#10;        ThemeProperty,&#10;        out PreviewTheme theme))&#10;    ApplyTheme(theme);</code></pre> |

Unity 6.7 adds native <code lang="function">TryGetValue</code> overloads for <code lang="class-name">Length</code> and <code lang="csharp">StyleEnum&lt;T&gt;</code> custom properties. Use those for typed properties. Use <code lang="function">TryGetByEnum</code> to parse an existing <code lang="csharp">CustomStyleProperty&lt;string&gt;</code>.

## Element capture

To capture an element attached to a panel in Unity 6.7, use Unity's <code lang="function">CaptureToRenderTexture</code> or the editor's <code lang="function">CaptureToPNG</code>. Release the returned render texture when you no longer need it.

## USS classes and style sheets

| Unity | FastTools |
|---|---|
| <code lang="csharp">AddToClassList("selected")</code> | <code lang="csharp">AddClass("selected")</code> |
| <code lang="csharp">RemoveFromClassList("selected")</code> | <code lang="csharp">RemoveClass("selected")</code> |
| <code lang="csharp">ToggleInClassList("selected")</code> | <code lang="csharp">ToggleClass("selected")</code> |
| <code lang="csharp">EnableInClassList("selected", isFree)</code> | <code lang="csharp">EnableClass("selected", isFree)</code> |
| <code lang="csharp">ClearClassList()</code> | <code lang="csharp">ClearClasses()</code> |
| <code lang="csharp">styleSheets.Add(sheet)</code> | <code lang="csharp">AddStyleSheet(sheet)</code> |
| <code lang="csharp">styleSheets.Insert(0, sheet)</code> | <code lang="csharp">InsertStyleSheet(0, sheet)</code> |
| <code lang="csharp">styleSheets.Remove(sheet)</code> | <code lang="csharp">RemoveStyleSheet(sheet)</code> |
| <code lang="csharp">styleSheets.Clear()</code> | <code lang="csharp">ClearStyleSheets()</code> |

- Methods for several classes or style sheets take the plural name: <code lang="csharp">AddClasses("selected", "free")</code>, <code lang="csharp">AddStyleSheets(baseSheet, themeSheet)</code>.
- <code lang="function">EnableClasses</code> takes the flag first: <code lang="csharp">EnableClasses(isFree, "selected", "free")</code>.
- <code lang="csharp">EnableStyleSheet(darkSheet, isDark)</code> adds or removes a style sheet, as <code lang="function">EnableClass</code> does for a class.

All of these methods have a variant with the suffix <code lang="csharp">If</code>. Name the arguments when a method takes two flags: <code lang="csharp">EnableClassIf(condition: isEditable, "selected", enable: isFree)</code>.

## Values and events

| Unity | FastTools |
|---|---|
| <code lang="csharp">value = 10</code> | <code lang="csharp">SetValue(10)</code> |
| <code lang="csharp">SetValueWithoutNotify(10)</code> | <code lang="csharp">SetValue(10, notify: false)</code> |
| <code lang="csharp">RegisterValueChangedCallback(OnChanged)</code> | <code lang="csharp">AddValueChanged(OnChanged)</code> |
| <code lang="csharp">UnregisterValueChangedCallback(OnChanged)</code> | <code lang="csharp">RemoveValueChanged(OnChanged)</code> |
| <code lang="csharp">clicked += Refresh</code> | <code lang="csharp">AddClicked(Refresh)</code> |
| <code lang="csharp">clicked -= Refresh</code> | <code lang="csharp">RemoveClicked(Refresh)</code> |

For custom value types, use the generic <code lang="csharp">SetValue&lt;T, TValue&gt;(…)</code> and <code lang="csharp">AddValueChanged&lt;TField, TValue&gt;(…)</code>.

For <code lang="csharp">Unity.Mathematics</code> types (<code lang="class-name">float3</code>, <code lang="class-name">int2</code>, <code lang="class-name">quaternion</code>), <code lang="function">SetValue</code> and <code lang="function">AddValueChanged</code> need no type arguments. The overloads are in the separate assembly `Aspid.FastTools.VisualElements.Math` ([API reference](https://vpdpersonal.github.io/Aspid.FastTools/api/Aspid.FastTools.UIElements.INotifyValueChangedMathExtensions)), which compiles when the `com.unity.mathematics` package is installed, and on Unity 6000.5 and later, where `Unity.Mathematics` ships in the engine.

Unity's methods for event callbacks return <code lang="csharp">void</code>, so their FastTools counterparts have the suffix <code lang="csharp">Self</code>:

| Unity | FastTools |
|---|---|
| <code lang="csharp">RegisterCallback&lt;ClickEvent&gt;(OnClick)</code> | <code lang="csharp">RegisterCallbackSelf&lt;Button, ClickEvent&gt;(OnClick)</code> |
| <code lang="csharp">RegisterCallbackOnce&lt;ClickEvent&gt;(OnClick)</code> | <code lang="csharp">RegisterCallbackOnceSelf&lt;Button, ClickEvent&gt;(OnClick)</code> |
| <code lang="csharp">UnregisterCallback&lt;ClickEvent&gt;(OnClick)</code> | <code lang="csharp">UnregisterCallbackSelf&lt;Button, ClickEvent&gt;(OnClick)</code> |

These methods take the same <code lang="csharp">TrickleDown</code> and user arguments as Unity's and return the element, so a chain continues:

```csharp
var apply = new Button()
    .RegisterCallbackSelf((PointerEnterEvent evt) => Hover())
    .SetTooltip("Apply");
```

The type arguments are inferred only from a callback with a typed parameter, as above. For a method group or a lambda without parameter types, name both: <code lang="csharp">RegisterCallbackSelf&lt;Button, ClickEvent&gt;(OnClick)</code>.

## Focus

| Unity | FastTools |
|---|---|
| <code lang="csharp">Focus()</code> | <code lang="csharp">FocusSelf()</code> |
| <code lang="csharp">Blur()</code> | <code lang="csharp">BlurSelf()</code> |

| Before — Unity API | After — FastTools |
|---|---|
| <pre lang="csharp"><code>if (manaCost.focusController?&#10;        .focusedElement == manaCost)&#10;    Refresh();</code></pre> | <pre lang="csharp"><code>if (manaCost.IsFocused())&#10;    Refresh();</code></pre> |

> [!NOTE]
> <code lang="csharp">IsFocused()</code> returns <code lang="csharp">false</code> for a field inside another field (a <code lang="class-name">FloatField</code> of a <code lang="class-name">Vector3Field</code>) or in a list row. Track such a field with <code lang="class-name">FocusInEvent</code> and <code lang="class-name">FocusOutEvent</code>.

## Manipulators

| Before — Unity API | After — FastTools |
|---|---|
| <pre lang="csharp"><code>title.AddManipulator(&#10;    new Clickable(Refresh));</code></pre> | <pre lang="csharp"><code>title.AddClickable(Refresh);</code></pre> |

For keyboard navigation and context menus:

```csharp
title.AddKeyboardNavigationManipulator(OnNavigate);
title.AddContextualMenuManipulator(BuildMenu);
```

The <code lang="csharp">out</code> overload lets you keep the manipulator for removal:

```csharp
title.AddClickable(Refresh, out var clickable);

// Later
title.RemoveManipulatorSelf(clickable);
```

## Editor extensions

| Before — Unity API | After — FastTools |
|---|---|
| <pre lang="csharp"><code>manaCost.bindingPath = "_manaCost";&#10;manaCost.Bind(serializedObject);</code></pre> | <pre lang="csharp"><code>manaCost.BindTo(&#10;    serializedObject, "_manaCost");</code></pre> |

| Unity | FastTools |
|---|---|
| <code lang="csharp">bindingPath = "_manaCost"</code> | <code lang="csharp">SetBindingPath("_manaCost")</code> |
| <code lang="csharp">BindProperty(property)</code> | <code lang="csharp">BindPropertyTo(property)</code> |
| <code lang="csharp">Unbind()</code> | <code lang="csharp">UnbindFrom()</code> |

<code lang="class-name">PropertyField</code> gets <code lang="function">SetLabel</code> and <code lang="function">AddValueChanged</code> / <code lang="function">RemoveValueChanged</code> with a <code lang="class-name">SerializedPropertyChangeEvent</code>:

```csharp
var manaCost = new PropertyField(
        serializedObject.FindProperty("_manaCost"))
    .SetLabel("Mana cost")
    .AddValueChanged(_ => Refresh());
```

### Open the script on double-click

<code lang="function">AddOpenScriptCommand</code> opens the script of a <code lang="class-name">MonoBehaviour</code> or <code lang="class-name">ScriptableObject</code> in the IDE on a left double-click; for any other object it adds nothing:

```csharp
title.AddOpenScriptCommand(target);
```

### The element's window

```csharp
var window = title.GetOwnerWindow();
```

Returns the element’s window. If none is found, falls back to the focused window, then the window under the pointer; returns <code lang="csharp">null</code> if none is available.

### The FastTools theme

```csharp
rootVisualElement
    .AddAspidWindowTheme()
    .AddStyleSheet(catalogSheet);
```

The window takes the colours of the FastTools windows: the theme picked under **Appearance** in the FastTools settings, a theme of the project included, and the light palette on the light editor skin. A new pick recolours it at once. Colour your own style sheet with the `--aspid-colors-*` tokens:

```css
.ability-sidebar {
    background-color: var(--aspid-colors-surface-card);
}
```

## Package sample

The catalog window of the [EditorTools](../tutorials/EditorTools/README.md) sample is built with these extensions.

![The Ability Catalog window from the EditorTools sample](../tutorials/EditorTools/Images/demo.gif)
