import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/g/g1lrnbqix.css';
import '../../css/q/qpz28dydz.css';
import '../../css/x/xp918bbfw.css';
import '../../css/b/bjklcmb8a.css';
import '../../css/k/knixs5_fm.css';

const viewBox = {"width":512,"height":512};
const content = `<g class="d2kvgvbvc"><path class="g1lrnbqix"/><path class="qpz28dydz"/><path class="xp918bbfw"/><path class="bjklcmb8a"/><path class="knixs5_fm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:gy-1x1"} {...others} />);
}

export default Component;
