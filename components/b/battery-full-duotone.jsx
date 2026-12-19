import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/k/k50witevk.css';
import '../../css/q/q9_m3jb2i.css';
import '../../css/d/dvcea3bee.css';
import '../../css/w/wuus676cp.css';
import '../../css/k/k6eu-hsqd.css';
import '../../css/b/boxwgqbzm.css';
import '../../css/t/tbgjqzbbm.css';
import '../../css/d/dh60kh2xr.css';
import '../../css/z/zvhk0xbsy.css';
import '../../css/v/v-2svxfsz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="k50witevk"/><path class="q9_m3jb2i"/><path class="dvcea3bee"/><path class="wuus676cp"/><path class="k6eu-hsqd"/></g><path class="boxwgqbzm"/><path class="tbgjqzbbm"/><path class="dh60kh2xr"/><path class="zvhk0xbsy"/><path class="v-2svxfsz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:battery-full-duotone"} {...others} />);
}

export default Component;
