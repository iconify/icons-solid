import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/y/y_48tybwt.css';
import '../../css/l/ln84477bd.css';
import '../../css/p/p4x3cubuq.css';
import '../../css/e/ep45xfboi.css';
import '../../css/r/rcvsywbbj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="wm-shadow y_48tybwt"/><path class="ln84477bd"/><path class="p4x3cubuq"/><path class="ep45xfboi wm-shine"/><path class="rcvsywbbj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:dumpling"} {...others} />);
}

export default Component;
