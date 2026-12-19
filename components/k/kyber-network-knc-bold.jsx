import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/pzucqfbem.css';
import '../../css/b/bnr71rbqc.css';
import '../../css/f/fzfmbz7vu.css';
import '../../css/n/ne6beenku.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="pzucqfbem"/><path class="bnr71rbqc"/><path class="fzfmbz7vu"/><path class="ne6beenku"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:kyber-network-knc-bold"} {...others} />);
}

export default Component;
