import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qv4t-c5he.css';
import '../../css/t/ty2t0acal.css';
import '../../css/l/lybhembuc.css';
import '../../css/l/lmem_cc-z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="qv4t-c5he"/><path class="ty2t0acal"/><path class="lybhembuc"/><path class="lmem_cc-z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:quote-down-outline"} {...others} />);
}

export default Component;
