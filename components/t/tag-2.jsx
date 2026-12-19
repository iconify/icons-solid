import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/c/c-s4z5hxk.css';
import '../../css/y/ylax5-j2b.css';
import '../../css/d/dibtb6b1s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="c-s4z5hxk"/><path class="ylax5-j2b"/><path class="dibtb6b1s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:tag-2"} {...others} />);
}

export default Component;
