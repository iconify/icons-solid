import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/spf50lb9v.css';
import '../../css/t/tk6h4nisp.css';
import '../../css/j/j2a9kwwkd.css';
import '../../css/u/ub2fljlmr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="spf50lb9v"/><path class="tk6h4nisp"/><path class="j2a9kwwkd"/><path class="ub2fljlmr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:programming-arrows-bulk"} {...others} />);
}

export default Component;
