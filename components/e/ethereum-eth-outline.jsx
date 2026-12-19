import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/k4yffbbsf.css';
import '../../css/o/oniz-oboe.css';
import '../../css/c/cw-xysboe.css';
import '../../css/u/uxdjqabkz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="k4yffbbsf"/><path class="oniz-oboe"/><path class="cw-xysboe"/><path class="uxdjqabkz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ethereum-eth-outline"} {...others} />);
}

export default Component;
