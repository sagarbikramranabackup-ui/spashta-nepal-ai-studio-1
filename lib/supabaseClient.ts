import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://tvtexqmlljshmicddfgp.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InR2dGV4cW1sbGpzaG1pY2RkZmdwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQyNTA3MjgsImV4cCI6MjA3OTgyNjcyOH0.TfWBbXY4Bi0S7BFlfDCSF-HvYK1KWmRMtuaa8HjYEaI';

export const supabase = createClient(supabaseUrl, supabaseKey);

// Helper to map DB response to App Type
export const mapCause = (data: any): any => ({
  id: String(data.id),
  title: String(data.title || ''),
  nepaliTitle: String(data.nepali_title || data.title || ''),
  description: String(data.description || ''),
  location: String(data.location || ''),
  targetAmount: Number(data.target_amount || 0),
  raisedAmount: Number(data.raised_amount || 0),
  image: String(data.image_url || 'https://picsum.photos/800/600'),
  category: String(data.category || 'General'),
  isPunyaKosh: Boolean(data.is_punya_kosh),
  donorsCount: 0, 
  punyaMultiplier: data.punya_multiplier ? Number(data.punya_multiplier) : undefined
});