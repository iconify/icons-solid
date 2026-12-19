import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vo9joebvh.css';
import '../../css/e/e-k-tnwgo.css';
import '../../css/t/tv1-mybhi.css';
import '../../css/e/eq0edyvjr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="vo9joebvh"/><path class="e-k-tnwgo"/><path class="tv1-mybhi"/><path class="eq0edyvjr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:receipt-disscount-outline"} {...others} />);
}

export default Component;
