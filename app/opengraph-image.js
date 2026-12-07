import {ImageResponse} from 'next/og';
import {profile} from '@/data/portfolio';
import {socialImage} from './site-metadata';

export const alt = socialImage.alt;
export const size = {width: socialImage.width, height: socialImage.height};
export const contentType = socialImage.type;

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{display: 'flex', width: '100%', height: '100%', padding: 40, background: '#E8EDEA', color: '#18242B'}}>
      <div style={{display: 'flex', flexDirection: 'column', flex: 1, border: '3px solid #18242B', background: '#F3F6F4'}}>
        <div style={{display: 'flex', flex: 1, padding: '56px 60px', justifyContent: 'space-between', alignItems: 'center'}}>
          <div style={{display: 'flex', flexDirection: 'column', maxWidth: 640}}>
            <div style={{fontSize: 30, color: '#4A5A61'}}>{profile.name}</div>
            <div style={{marginTop: 18, fontSize: 68, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2}}>{`${profile.headline}, ${profile.focus}.`}</div>
          </div>
          <div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-start', width: 290}}>
            <div style={{display: 'flex', border: '3px solid #18242B', padding: '14px 18px', fontSize: 26, fontWeight: 700}}>Web, iOS, Android</div>
            <div style={{display: 'flex', marginLeft: 40, width: 5, height: 70, background: '#2348D0'}} />
            <div style={{display: 'flex', border: '3px solid #18242B', borderRadius: 30, padding: '14px 22px', fontSize: 26, fontWeight: 700}}>ElevenLabs</div>
          </div>
        </div>
        <div style={{display: 'flex', borderTop: '3px solid #18242B', padding: '20px 60px', fontSize: 26, color: '#4A5A61'}}>
          Chemical engineer turned backend engineer. I still think in process flows.
        </div>
      </div>
    </div>,
    size,
  );
}
