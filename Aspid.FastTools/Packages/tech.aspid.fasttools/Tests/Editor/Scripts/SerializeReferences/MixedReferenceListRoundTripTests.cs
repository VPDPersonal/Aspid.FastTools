using System;
using System.IO;
using System.Linq;
using UnityEditor;
using UnityEngine;
using NUnit.Framework;
using System.Collections;
using UnityEngine.TestTools;
using UnityEngine.Serialization;
using Aspid.FastTools.SerializeReferences.Editors;

// ReSharper disable once CheckNamespace
namespace Aspid.FastTools.Tests.Editors.SerializeReferences
{
    [TestFixture]
    internal sealed class MixedReferenceListRoundTripTests
    {
        private const long NullRid = -2;
        private const long HealthyRid = 11001;
        private const long MissingRid = 11002;
        private const string MissingClass = "AspidMissingListRoundTripSword";
        private const string Field = nameof(MixedReferenceListAsset.weapons);

        private long _fileId;
        private string _path;
        private MixedReferenceListAsset _asset;
        private SerializationMode _serializationMode;

        [SetUp]
        public void SetUp()
        {
            _serializationMode = EditorSettings.serializationMode;
            EditorSettings.serializationMode = SerializationMode.ForceText;

            _path = AssetDatabase.GenerateUniqueAssetPath("Assets/__AspidMixedReferenceListRoundTrip__.asset");
            _asset = ScriptableObject.CreateInstance<MixedReferenceListAsset>();
            var healthy = new TestSword { damage = 13 };
            var missing = new TestSword { damage = 27 };
            _asset.weapons.Add(healthy);
            _asset.weapons.Add(null);
            _asset.weapons.Add(missing);

            Assert.IsTrue(ManagedReferenceUtility.SetManagedReferenceIdForObject(
                _asset, healthy, HealthyRid));
            Assert.IsTrue(ManagedReferenceUtility.SetManagedReferenceIdForObject(
                _asset, missing, MissingRid));

            AssetDatabase.CreateAsset(_asset, _path);
            Assert.IsTrue(AssetDatabase.TryGetGUIDAndLocalFileIdentifier(_asset, out _, out _fileId));

            var yaml = File.ReadAllText(_path);
            var original = $"    - rid: {MissingRid}\n      type: {{class: {nameof(TestSword)},";
            var changed = $"    - rid: {MissingRid}\n      type: {{class: {MissingClass},";
            yaml = yaml.Replace("\r\n", "\n");
            StringAssert.Contains(original, yaml);
            UnloadAsset();
            File.WriteAllText(_path, yaml.Replace(original, changed));
            Reimport();
        }

        [TearDown]
        public void TearDown()
        {
            try
            {
                if (_asset != null) Undo.ClearUndo(_asset);
                if (string.IsNullOrEmpty(_path)) return;

                SerializeReferenceMissingListGuard.ForgetNotes(_path);
                AssetDatabase.DeleteAsset(_path);
            }
            finally
            {
                EditorSettings.serializationMode = _serializationMode;
            }
        }

        [UnityTest]
        public IEnumerator ReorderAndSave_KeepsHealthyNullAndMissingEntries()
        {
            AssertMixedList(HealthyRid, NullRid, MissingRid);
            MoveElement(from: 0, to: 1);

            yield return SaveAndReimport();

            AssertMixedList(NullRid, HealthyRid, MissingRid);
        }

        [UnityTest]
        public IEnumerator ReorderMissingPastNullAndSave_KeepsBothEntries()
        {
            AssertMixedList(HealthyRid, NullRid, MissingRid);
            MoveElement(from: 2, to: 0);

            yield return SaveAndReimport();

            // Unity can collapse the missing reference to the same null id as its sibling. The guard can
            // recover its data but cannot reliably tell which of the two null slots came from the move.
            Assert.IsTrue(SerializeReferenceYamlEditor.TryReadTopLevelArrayRids(_path, _fileId, Field, out var rids));
            CollectionAssert.AreEquivalent(new[] { HealthyRid, NullRid, MissingRid }, rids);
            Assert.AreEqual(HealthyRid, rids[1]);
            AssertMixedList(rids.ToArray());
        }

        [UnityTest]
        public IEnumerator UndoThenReplace_PreservesMissingDataUntilTheReplacementIsSaved()
        {
            AssertMixedList(HealthyRid, NullRid, MissingRid);
            Undo.IncrementCurrentGroup();
            ReplaceMissingElement();
            Undo.FlushUndoRecordObjects();
            Undo.PerformUndo();

            yield return SaveAndReimport();

            AssertMixedList(HealthyRid, NullRid, MissingRid);

            Undo.IncrementCurrentGroup();
            ReplaceMissingElement();

            yield return SaveAndReimport();

            Assert.IsFalse(UnityEditor.SerializationUtility.HasManagedReferencesWithMissingTypes(_asset));
            Assert.IsTrue(SerializeReferenceYamlEditor.TryReadTopLevelArrayRids(_path, _fileId, Field, out var rids));
            Assert.AreEqual(3, rids.Count);
            Assert.AreEqual(HealthyRid, rids[0]);
            Assert.AreEqual(NullRid, rids[1]);
            Assert.GreaterOrEqual(rids[2], 0);
            Assert.AreNotEqual(HealthyRid, rids[2]);
            Assert.AreNotEqual(MissingRid, rids[2]);
            Assert.AreEqual(13, ((TestSword)_asset.weapons[0]).damage);
            Assert.IsNull(_asset.weapons[1]);
            Assert.AreEqual(41, ((TestSword)_asset.weapons[2]).damage);
            StringAssert.DoesNotContain(MissingClass, File.ReadAllText(_path));
        }

        private void MoveElement(int from, int to)
        {
            using var serialized = new SerializedObject(_asset);
            var list = serialized.FindProperty(Field);
            Assert.IsTrue(list.MoveArrayElement(srcIndex: from, dstIndex: to));
            Assert.IsTrue(serialized.ApplyModifiedProperties());
        }

        private void ReplaceMissingElement()
        {
            using var serialized = new SerializedObject(_asset);
            var element = serialized.FindProperty(Field).GetArrayElementAtIndex(2);
            Assert.IsTrue(SerializeReferenceWriter.SetValue(element, type: typeof(TestSword),
                create: () => new TestSword { damage = 41 }));
            Assert.AreEqual(41, ((TestSword)_asset.weapons[2]).damage);
        }

        private void Reimport()
        {
            AssetDatabase.ImportAsset(_path, options: ImportAssetOptions.ForceUpdate | ImportAssetOptions.ForceSynchronousImport);
            _asset = AssetDatabase.LoadAssetAtPath<MixedReferenceListAsset>(_path);
            Assert.IsNotNull(_asset);
        }

        private void UnloadAsset()
        {
            Undo.ClearUndo(_asset);
            Resources.UnloadAsset(_asset);
        }

        private IEnumerator SaveAndReimport()
        {
            // Write a real change even when Undo has returned the list to its last saved state.
            _asset.revision++;
            EditorUtility.SetDirty(_asset);
            AssetDatabase.SaveAssets();

            var hasFlushed = false;
            EditorApplication.delayCall += () => hasFlushed = true;
            var deadline = EditorApplication.timeSinceStartup + 10;
            while (!hasFlushed && EditorApplication.timeSinceStartup < deadline)
                yield return null;

            Assert.IsTrue(hasFlushed, "The save guard's delayCall did not run.");
            UnloadAsset();
            Reimport();
        }

        private void AssertMixedList(params long[] expected)
        {
            Assert.IsTrue(SerializeReferenceYamlEditor.TryReadTopLevelArrayRids(_path, _fileId, Field, out var rids));
            CollectionAssert.AreEqual(expected, rids);
            Assert.AreEqual(expected.Length, _asset.weapons.Count);

            var healthyIndex = Array.IndexOf(expected, HealthyRid);
            Assert.AreEqual(13, ((TestSword)_asset.weapons[healthyIndex]).damage);
            Assert.IsNull(_asset.weapons[Array.IndexOf(expected, NullRid)]);

            var missingIndex = Array.IndexOf(expected, MissingRid);
            Assert.IsNull(_asset.weapons[missingIndex]);
            var missing = UnityEditor.SerializationUtility.GetManagedReferencesWithMissingTypes(_asset).Single();
            Assert.AreEqual(MissingRid, missing.referenceId);
            Assert.AreEqual(MissingClass, missing.className);

            var elementPath = $"{Field}.Array.data[{missingIndex}]";
            Assert.IsTrue(SerializeReferenceYamlEditor.TryReadArrayElementEntryBlock(
                _path, fileId: _fileId, elementPath: elementPath, rid: out var rid, entryLines: out var lines));
            Assert.AreEqual(MissingRid, rid);
            StringAssert.Contains("damage: 27", string.Join("\n", lines));
        }
    }
}
