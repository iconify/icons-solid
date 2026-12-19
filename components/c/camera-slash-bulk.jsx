import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/i58vyeb_g.css';
import '../../css/w/wnnp88b3e.css';
import '../../css/j/jx28-zbwu.css';
import '../../css/e/exfb7gb1s.css';
import '../../css/s/swwpmzlav.css';
import '../../css/a/a0-c4-bjt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="i58vyeb_g"/><path class="wnnp88b3e"/><path class="jx28-zbwu"/><path class="exfb7gb1s"/><path class="swwpmzlav"/><path class="a0-c4-bjt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:camera-slash-bulk"} {...others} />);
}

export default Component;
