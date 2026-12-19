import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/ctmlwr6df.css';
import '../../css/r/r8cftub_v.css';
import '../../css/j/j52heexlu.css';
import '../../css/c/c8q_bhbfv.css';
import '../../css/g/gwyarcdzu.css';
import '../../css/c/crxk41erp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ctmlwr6df"/><path class="r8cftub_v"/><path class="j52heexlu"/><path class="c8q_bhbfv"/><path class="gwyarcdzu"/><path class="crxk41erp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:menu-board-outline"} {...others} />);
}

export default Component;
