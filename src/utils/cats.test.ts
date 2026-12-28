import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const KEY = 'portfolio-cats';
let cats: typeof import('./cats');

// Finds live in the module, so each test loads its own.
beforeEach(() => {
  vi.resetModules();
});

const load = async () => {
  cats = await import('./cats');
  return renderHook(() => cats.useCatsFound()).result;
};

describe('the cat hunt', () => {
  it('counts each spot once, in order, and remembers it', async () => {
    const found = await load();
    expect(found.current).toEqual([]);
    act(() => cats.findCat('research'));
    act(() => cats.findCat('home'));
    act(() => cats.findCat('home'));
    expect(found.current).toEqual(['home', 'research']);
    expect(localStorage.getItem(KEY)).toBe('["home","research"]');
  });

  it('picks up where the last visit stopped, dropping spots that are gone', async () => {
    localStorage.setItem(KEY, '["experience","projects","notFound"]');
    expect((await load()).current).toEqual(['projects', 'notFound']);
  });

  it.each(['{oops', '3', 'null'])('starts afresh from %s', async (saved) => {
    localStorage.setItem(KEY, saved);
    expect((await load()).current).toEqual([]);
  });
});
