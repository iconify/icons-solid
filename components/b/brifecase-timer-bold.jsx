import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/m3vh8ccqh.css';
import '../../css/g/g06ge2brw.css';
import '../../css/l/lqyn7-a6b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="m3vh8ccqh"/><path class="g06ge2brw"/><path class="lqyn7-a6b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:brifecase-timer-bold"} {...others} />);
}

export default Component;
