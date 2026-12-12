#if UNITY_6000_6_OR_NEWER
using UnityEngine;
using NUnit.Framework;
using System.Collections;
using UnityEngine.TestTools;
using UnityEngine.UIElements;
using System.Collections.Generic;
using Aspid.FastTools.UIElements;
using Object = UnityEngine.Object;

// ReSharper disable once CheckNamespace
namespace Aspid.FastTools.Tests.Editors.VisualElements
{
    [TestFixture]
    internal sealed class ModernStyleExtensionsTests
    {
        [Test]
        public void SetBackdropFilter_PreservesElementFilterAndReturnsReceiver()
        {
            var element = new Label();
            var style = element.style;
            var grayscale = new FilterFunction(FilterFunctionType.Grayscale);
            var blur = new FilterFunction(FilterFunctionType.Blur);
            grayscale.AddParameter(new FilterParameter(value: 0.5f));
            blur.AddParameter(new FilterParameter(value: 4f));
            var foreground = new List<FilterFunction> { grayscale };
            var background = new List<FilterFunction> { blur };
            style.SetFilter(foreground);

            Assert.AreSame(style, style.SetBackdropFilter(background));
            CollectionAssert.AreEqual(background, style.backdropFilter.value);
            CollectionAssert.AreEqual(foreground, style.filter.value);

            Label result = element.SetBackdropFilter(StyleKeyword.Null);

            Assert.AreSame(element, result);
            Assert.AreEqual(StyleKeyword.Null, style.backdropFilter.keyword);
            CollectionAssert.AreEqual(foreground, style.filter.value);
        }

#if UNITY_6000_7_OR_NEWER
        [Test]
        public void SetGap_SetsBothAxesAndReturnsStyle()
        {
            var style = new VisualElement().style;
            var percent = Length.Percent(value: 10);

            Assert.AreSame(style, style.SetGap(percent));
            Assert.AreEqual(percent, style.rowGap.value);
            Assert.AreEqual(percent, style.columnGap.value);
            Assert.AreSame(style, style.SetGap(row: 8, column: 12));
            Assert.AreEqual(new Length(value: 8), style.rowGap.value);
            Assert.AreEqual(new Length(value: 12), style.columnGap.value);
        }

        [Test]
        public void SetSingleGap_LeavesOtherAxisUnchanged()
        {
            var element = new Label().SetGap(value: 6);
            var style = element.style;
            var percent = Length.Percent(value: 10);

            Label result = element.SetRowGap(percent);

            Assert.AreSame(element, result);
            Assert.AreEqual(percent, style.rowGap.value);
            Assert.AreEqual(new Length(value: 6), style.columnGap.value);

            Assert.AreSame(element, element.SetColumnGap(StyleKeyword.Null));
            Assert.AreEqual(StyleKeyword.Null, style.columnGap.keyword);
            Assert.AreEqual(percent, style.rowGap.value);

            element.SetGap(StyleKeyword.Null);
            Assert.AreEqual(StyleKeyword.Null, style.rowGap.keyword);
            Assert.AreEqual(StyleKeyword.Null, style.columnGap.keyword);
        }

        [Test]
        public void SetBoxShadow_WritesValueAndResetsKeyword()
        {
            var shadow = new BoxShadow { offset = new Vector2(2, 3), color = Color.black, blurRadius = 4 };
            var element = new Label();
            var style = element.style;

            Assert.AreSame(style, style.SetBoxShadow(shadow));
            Assert.AreEqual(shadow, style.boxShadow.value);

            Label result = element.SetBoxShadow(StyleKeyword.Null);

            Assert.AreSame(element, result);
            Assert.AreEqual(StyleKeyword.Null, style.boxShadow.keyword);
        }

        [Test]
        public void SetAnimationStyles_PreserveListOrderingAndResetIndependently()
        {
            var first = new UIAnimationClip();
            var second = new UIAnimationClip();

            try
            {
                var names = new List<UIAnimationClip> { first, second };
                var durations = new List<float> { 0.75f, 1.5f };
                var delays = new List<float> { 0f, 0.25f };
                var iterations = new List<AnimationIterationCount>
                {
                    new AnimationIterationCount(value: 2), AnimationIterationCount.Infinite()
                };
                var directions = new List<AnimationDirection> { AnimationDirection.Reverse, AnimationDirection.Alternate };
                var playStates = new List<AnimationPlayState> { AnimationPlayState.Running, AnimationPlayState.Paused };
                var element = new Label();

                Label result = element
                    .SetAnimationNames(names)
                    .SetAnimationDuration(durations)
                    .SetAnimationDelay(delays)
                    .SetAnimationIterationCount(iterations)
                    .SetAnimationDirection(directions)
                    .SetAnimationPlayStates(playStates);

                Assert.AreSame(element, result);
                var style = element.style;
                CollectionAssert.AreEqual(names, style.animationNames.value);
                CollectionAssert.AreEqual(durations, style.animationDuration.value);
                CollectionAssert.AreEqual(delays, style.animationDelay.value);
                CollectionAssert.AreEqual(iterations, style.animationIterationCount.value);
                CollectionAssert.AreEqual(directions, style.animationDirection.value);
                CollectionAssert.AreEqual(playStates, style.animationPlayStates.value);

                var reversed = new List<UIAnimationClip> { second, first };
                Assert.AreSame(style, style.SetAnimationNames(reversed).SetAnimationDelay(StyleKeyword.Null));
                CollectionAssert.AreEqual(reversed, style.animationNames.value);
                Assert.AreEqual(StyleKeyword.Null, style.animationDelay.keyword);
                CollectionAssert.AreEqual(durations, style.animationDuration.value);
            }
            finally
            {
                Object.DestroyImmediate(first);
                Object.DestroyImmediate(second);
            }
        }

        [Test]
        public void SetBackgroundImage_AcceptsNativeGradient()
        {
            var gradient = BackgroundGradient.Linear(angle: 0f, stops: new[]
            {
                BackgroundGradientStop.Percent(Color.red, fraction: 0f),
                BackgroundGradientStop.Percent(Color.blue, fraction: 1f)
            });
            var element = new Label();
            Label result = element.SetBackgroundImage(Background.FromGradient(gradient));

            Assert.AreSame(element, result);
            Assert.AreEqual(gradient, element.style.backgroundImage.value.gradient);
        }

        [UnityTest]
        public IEnumerator SetGap_ChangesFlexLayoutAfterRemovingChild()
        {
            using var panel = new TestPanel();
            var container = new VisualElement().SetGap(row: 8, column: 12);
            var first = Tile();
            var middle = Tile();
            var last = Tile();
            container.Add(first);
            container.Add(middle);
            container.Add(last);
            panel.Root.Add(container);
            yield return null;
            yield return null;

            // The layout engine rounds edges to the panel's device pixels.
            var pixel = 1f / container.scaledPixelsPerPoint + 0.001f;
            Assert.That(middle.layout.y - first.layout.yMax, Is.EqualTo(8f).Within(pixel));
            Assert.That(last.layout.y - middle.layout.yMax, Is.EqualTo(8f).Within(pixel));

            middle.RemoveFromHierarchy();
            yield return null;
            yield return null;

            Assert.That(last.layout.y - first.layout.yMax, Is.EqualTo(8f).Within(pixel));

            container.SetFlexDirection(FlexDirection.Row);
            yield return null;
            yield return null;

            Assert.That(last.layout.x - first.layout.xMax, Is.EqualTo(12f).Within(pixel));
        }

        [UnityTest]
        public IEnumerator SetZIndex_ChangesPickingOrderAndRestoresItWithAuto()
        {
            using var panel = new TestPanel();
            var container = Tile();
            var first = Tile().SetPosition(Position.Absolute);
            var second = Tile().SetPosition(Position.Absolute);
            container.Add(first);
            container.Add(second);
            panel.Root.Add(container);
            yield return null;
            yield return null;

            var point = container.worldBound.center;
            Assert.AreSame(second, panel.Root.panel.Pick(point));

            Assert.AreSame(first.style, first.style.SetZIndex(value: 1));
            yield return null;
            yield return null;

            Assert.AreSame(first, panel.Root.panel.Pick(point));

            Assert.AreSame(first, first.SetZIndex(StyleKeyword.Auto));
            yield return null;
            yield return null;

            Assert.AreSame(second, panel.Root.panel.Pick(point));
        }

        private static VisualElement Tile() =>
            new VisualElement().SetWidth(value: 40).SetHeight(value: 40);
#endif
    }
}
#endif
