using UnityEngine;
using System.Collections.Generic;

// ReSharper disable once CheckNamespace
namespace Aspid.FastTools.Tests.Editors.SerializeReferences
{
    internal sealed class MixedReferenceListAsset : ScriptableObject
    {
        [SerializeReference] public List<ITestWeapon> weapons = new();
        public int revision;
    }
}
