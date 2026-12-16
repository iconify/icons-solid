import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/u/u0ydl9buk.css';
import '../../css/n/nqs4mkwdh.css';
import '../../css/k/knb4x5zvt.css';
import '../../css/y/yt3vsfbpu.css';
import '../../css/f/f0gjkw2gt.css';
import '../../css/k/klzcy0ogc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="u0ydl9buk"/><path class="nqs4mkwdh wm-shine"/><path class="knb4x5zvt wm-k"/><path class="wm-a yt3vsfbpu"/><path class="f0gjkw2gt wm-s"/><path class="klzcy0ogc wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:spider"} {...others} />);
}

export default Component;
