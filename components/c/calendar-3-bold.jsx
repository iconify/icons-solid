import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wssqosb4z.css';
import '../../css/q/qshdigbtx.css';
import '../../css/e/ehzgye4oj.css';
import '../../css/c/cxp57xeje.css';
import '../../css/k/k0ssjbfzc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="wssqosb4z"/><path class="qshdigbtx"/><path class="ehzgye4oj"/><path class="cxp57xeje"/><path class="k0ssjbfzc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:calendar-3-bold"} {...others} />);
}

export default Component;
