import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/i-r--m14x.css';
import '../../css/y/yd-vrw0wi.css';
import '../../css/c/chn6mibow.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="i-r--m14x"/><path class="yd-vrw0wi"/><path class="chn6mibow"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:map-2-twotone"} {...others} />);
}

export default Component;
