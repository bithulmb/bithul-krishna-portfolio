import {ImageResponse} from 'next/og';
import {profile} from '@/data/portfolio';
import {socialImage} from './site-metadata';

export const alt = socialImage.alt;
export const size = {width: socialImage.width, height: socialImage.height};
export const contentType = socialImage.type;

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{
      display: 'flex',
      width: '100%',
      height: '100%',
      padding: 70,
      flexDirection: 'column',
      justifyContent: 'space-between',
      background: 'radial-gradient(ellipse at top right, #183b32, #0b0e12 63%)',
      color: '#f1f5f9',
    }}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 80,
          height: 80,
          border: '2px solid #447768',
          borderRadius: 18,
          background: '#142823',
          color: '#a7f3d0',
          fontSize: 36,
          fontWeight: 700,
        }}>bk.</div>
        <div style={{fontSize: 25, color: '#a5b2c1'}}>{profile.role}</div>
      </div>
      <div style={{display: 'flex', flexDirection: 'column'}}>
        <div style={{fontSize: 88, fontWeight: 700, letterSpacing: -4}}>{profile.name}</div>
        <div style={{marginTop: 8, color: '#a7f3d0', fontSize: 48, letterSpacing: -1.5}}>{`${profile.headline} · ${profile.focus}`}</div>
      </div>
      <div style={{display: 'flex', borderTop: '2px solid #29333e', paddingTop: 23, color: '#a5b2c1', fontSize: 26}}>
        Python  ·  Real-time voice  ·  Payments  ·  Financial APIs
      </div>
    </div>,
    size,
  );
}
