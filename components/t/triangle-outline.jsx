import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rlzrrpbza.css';
import '../../css/j/j1i_ccbsv.css';
import '../../css/e/e1o5opu2q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="rlzrrpbza"/><path class="j1i_ccbsv"/><path class="e1o5opu2q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:triangle-outline"} {...others} />);
}

export default Component;
