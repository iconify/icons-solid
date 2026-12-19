import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/h/hrmsa1bod.css';
import '../../css/i/iftkq3bfk.css';
import '../../css/x/xw1g6uain.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="hrmsa1bod"/><path class="iftkq3bfk"/><path class="xw1g6uain"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:twitch-twotone"} {...others} />);
}

export default Component;
