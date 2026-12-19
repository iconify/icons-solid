import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hc5-42ndy.css';
import '../../css/w/w97q4_tgk.css';
import '../../css/y/y_l2wyb_w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="hc5-42ndy"/><path class="w97q4_tgk"/><path class="y_l2wyb_w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:target-bulk"} {...others} />);
}

export default Component;
