import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { SAMPLE_PROJECTS, SAMPLE_POSTS } from './data';
import { getStoredProjects, saveStoredProjects, getStoredPosts, saveStoredPosts } from './store';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  '';

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
  supabaseAnonKey &&
  supabaseUrl !== 'https://your-project.supabase.co'
);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// Projects Data Layer
export async function getProjects(): Promise<any[]> {
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && data && data.length > 0) {
        return data;
      }
    } catch (e) {
      console.warn('Supabase fetch failed, falling back to local store', e);
    }
  }
  return getStoredProjects();
}

export async function upsertProject(project: any): Promise<any> {
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('projects')
        .upsert(project)
        .select()
        .single();

      if (!error && data) {
        // Also sync local cache
        const local = getStoredProjects();
        const idx = local.findIndex((p: any) => p.id === data.id);
        if (idx >= 0) local[idx] = data;
        else local.unshift(data);
        saveStoredProjects(local);
        return data;
      }
    } catch (e) {
      console.warn('Supabase upsert failed, updating local store', e);
    }
  }

  // Fallback to local store
  const local = getStoredProjects();
  const idx = local.findIndex((p: any) => p.id === project.id);
  if (idx >= 0) local[idx] = project;
  else local.unshift(project);
  saveStoredProjects(local);
  return project;
}

export async function deleteProjectById(id: string): Promise<boolean> {
  if (supabase) {
    try {
      const { error } = await supabase
        .from('projects')
        .delete()
        .eq('id', id);

      if (!error) {
        const local = getStoredProjects().filter((p: any) => p.id !== id);
        saveStoredProjects(local);
        return true;
      }
    } catch (e) {
      console.warn('Supabase delete failed', e);
    }
  }

  const local = getStoredProjects().filter((p: any) => p.id !== id);
  saveStoredProjects(local);
  return true;
}

// Blog Posts Data Layer
export async function getPosts(): Promise<any[]> {
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('posts')
        .select('*')
        .order('date', { ascending: false });

      if (!error && data && data.length > 0) {
        return data;
      }
    } catch (e) {
      console.warn('Supabase fetch posts failed', e);
    }
  }
  return getStoredPosts();
}
