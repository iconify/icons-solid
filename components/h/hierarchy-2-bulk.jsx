import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vqo5a_dfz.css';
import '../../css/b/bxnrejcyt.css';
import '../../css/u/ub2fljlmr.css';
import '../../css/w/wxni2yb8w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="vqo5a_dfz"/><path class="bxnrejcyt"/><path class="ub2fljlmr"/><path class="wxni2yb8w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:hierarchy-2-bulk"} {...others} />);
}

export default Component;
