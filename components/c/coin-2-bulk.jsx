import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/uxuvs8bmc.css';
import '../../css/f/fyvtux-mk.css';
import '../../css/k/k9_i_vbns.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="uxuvs8bmc"/><path class="fyvtux-mk"/><path class="k9_i_vbns"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:coin-2-bulk"} {...others} />);
}

export default Component;
