import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/t56k-5btn.css';
import '../../css/w/wdfi-0evt.css';
import '../../css/c/ckqp1ybxi.css';
import '../../css/l/l67msqe7d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="t56k-5btn"/><path class="wdfi-0evt"/><path class="ckqp1ybxi"/><path class="l67msqe7d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:cpu-setting-bold"} {...others} />);
}

export default Component;
