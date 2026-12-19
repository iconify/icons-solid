import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ear1rg0hi.css';
import '../../css/s/s34rq93sw.css';
import '../../css/w/w0fgrbcdc.css';
import '../../css/d/dt8co8bay.css';
import '../../css/c/c_59ebbwm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ear1rg0hi"/><path class="s34rq93sw"/><path class="w0fgrbcdc"/><path class="dt8co8bay"/><path class="c_59ebbwm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:format-circle-bulk"} {...others} />);
}

export default Component;
