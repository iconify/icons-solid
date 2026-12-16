import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j6dgolbri.css';
import '../../css/s/s_ctdkbzr.css';
import '../../css/r/ry_z2vy-e.css';
import '../../css/h/hqzvye_nd.css';
import '../../css/i/it8s5bcma.css';
import '../../css/j/j22s6gbsa.css';
import '../../css/i/i0s0abczq.css';
import '../../css/u/ugg2lqbxy.css';
import '../../css/j/jga8tcc5e.css';
import '../../css/m/mcl-zubfj.css';
import '../../css/y/y0k1q5bul.css';
import '../../css/l/lt1zkdb9s.css';
import '../../css/i/iosncelht.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="j6dgolbri wm-shadow"/><path class="s_ctdkbzr wm-k"/><path class="ry_z2vy-e wm-k"/><path class="hqzvye_nd wm-k"/><path class="it8s5bcma wm-k"/><path class="j22s6gbsa wm-k"/><path class="i0s0abczq wm-s"/><path class="ugg2lqbxy wm-s"/><path class="jga8tcc5e wm-s"/><path class="mcl-zubfj wm-s"/><path class="wm-s y0k1q5bul"/><path class="lt1zkdb9s wm-k"/><path class="iosncelht wm-s"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:plum-blossom"} {...others} />);
}

export default Component;
