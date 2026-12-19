import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/pzzffqeec.css';
import '../../css/k/kyw3-mbmh.css';
import '../../css/q/qipyot8lq.css';
import '../../css/d/dxu44qbae.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="pzzffqeec"/><path class="kyw3-mbmh"/><path class="qipyot8lq"/><path class="dxu44qbae"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:mirroring-screen-bulk"} {...others} />);
}

export default Component;
