import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/x/xmt8jsk6z.css';
import '../../css/f/frr5ygbjs.css';
import '../../css/z/zge3vhbxg.css';
import '../../css/t/t431kurqp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="wm-shadow xmt8jsk6z"/><path class="frr5ygbjs"/><path class="zge3vhbxg"/><path class="t431kurqp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:bring-to-front"} {...others} />);
}

export default Component;
