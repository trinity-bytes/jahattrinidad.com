import { getImage } from 'astro:assets';
import profile from '../assets/profile/jahat.jpg';

/**
 * URL of the owner's square portrait for structured data (the `image` of the Person and ProfilePage
 * nodes): one size and one file for every page that describes the owner.
 */
export async function profilePortraitUrl(): Promise<string> {
  return (await getImage({ src: profile, width: 600, height: 600, format: 'jpg' })).src;
}
