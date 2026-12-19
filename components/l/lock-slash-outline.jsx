import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/z4fq6bk8o.css';
import '../../css/q/q6lv0ebje.css';
import '../../css/z/z5noj8gbb.css';
import '../../css/c/cir84wb_f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="z4fq6bk8o"/><path class="q6lv0ebje"/><path class="z5noj8gbb"/><path class="cir84wb_f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:lock-slash-outline"} {...others} />);
}

export default Component;
