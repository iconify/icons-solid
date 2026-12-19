import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/w/wg2_bzb9d.css';
import '../../css/v/v1nq53b9i.css';
import '../../css/x/xy0qebcnc.css';
import '../../css/n/n0d3ehcmk.css';
import '../../css/n/nsrclac4z.css';
import '../../css/i/i6eyuzr0i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="wg2_bzb9d"/><path class="v1nq53b9i"/><path class="xy0qebcnc"/><path class="n0d3ehcmk"/><path class="nsrclac4z"/><path class="i6eyuzr0i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:cup-twotone"} {...others} />);
}

export default Component;
