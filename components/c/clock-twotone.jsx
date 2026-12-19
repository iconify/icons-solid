import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pxe0lybzl.css';
import '../../css/n/nrbydnbvg.css';
import '../../css/j/jd9_lwagk.css';
import '../../css/o/ox1hglbss.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="pxe0lybzl"/><path class="nrbydnbvg"/><path class="jd9_lwagk"/><path class="ox1hglbss"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:clock-twotone"} {...others} />);
}

export default Component;
