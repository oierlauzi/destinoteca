import { execFileSync } from 'node:child_process';
import type { APIRoute } from 'astro';
import { adminConfig } from '@/site/admin';
import { href } from '@/site/url';

/**
 * The published panel edits `main`. On a development server it edits the
 * branch that is checked out, so that trying it never reaches the live site
 * by accident.
 */
const branch = () => (import.meta.env.DEV ? execFileSync('git', ['branch', '--show-current'], { encoding: 'utf8' }).trim() || 'main' : 'main');

export const GET: APIRoute = ({ site }) =>
  new Response(JSON.stringify(adminConfig(branch(), new URL(href(), site).href)), { headers: { 'Content-Type': 'application/json' } });
