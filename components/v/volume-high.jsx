import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/j/j6t2hobtv.css';
import '../../css/g/g09g8ibrd.css';
import '../../css/v/vf29wgbwm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="j6t2hobtv"/><path class="g09g8ibrd"/><path class="vf29wgbwm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:volume-high"} {...others} />);
}

export default Component;
