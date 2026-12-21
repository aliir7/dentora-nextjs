'use client';
import { Component, type ReactNode } from 'react';

// Only probe on demand. A blocked GPU can either return null or throw.
export function supportsWebGL() {
  try {
    const probe = document.createElement('canvas').getContext('webgl2');
    if (!probe) return false;
    probe.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}
export function allowAutoScene(reduced: boolean) {
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  return !reduced && !nav.connection?.saveData && (nav.deviceMemory ?? 8) > 2;
}
export class SceneGuard extends Component<{ children: ReactNode; fail: () => void }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.fail();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
