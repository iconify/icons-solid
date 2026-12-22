import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/q/qwwonpz_w.css';
import '../../css/f/fp43d_bcm.css';
import '../../css/q/qn_fycbck.css';
import '../../css/f/fqta17b_i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="qwwonpz_w"/><path class="fp43d_bcm"/><path class="qn_fycbck"/><path class="fqta17b_i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:house-plus"} {...others} />);
}

export default Component;
