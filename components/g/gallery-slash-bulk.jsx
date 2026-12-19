import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/w-7eq0bwk.css';
import '../../css/v/v0qx2sbgo.css';
import '../../css/v/vwsnhtbks.css';
import '../../css/i/i58vyeb_g.css';
import '../../css/e/en_z84b8i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="w-7eq0bwk"/><path class="v0qx2sbgo"/><path class="vwsnhtbks"/><path class="i58vyeb_g"/><path class="en_z84b8i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:gallery-slash-bulk"} {...others} />);
}

export default Component;
