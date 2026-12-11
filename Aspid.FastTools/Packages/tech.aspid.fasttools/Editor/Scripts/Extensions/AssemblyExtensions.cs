using UnityEngine;
using System.Reflection;

// ReSharper disable once CheckNamespace
namespace Aspid.FastTools.Editors
{
    internal static class AssemblyExtensions
    {
        internal static string GetAssemblyPath(this Assembly assembly)
        {
#if UNITY_6000_4_OR_NEWER
            return assembly.GetLoadedAssemblyPath();
#else
            return assembly.Location;
#endif
        }
    }
}
