import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/ub2fljlmr.css';
import '../../css/q/qhgiq31ly.css';
import '../../css/b/bbyto-bgd.css';
import '../../css/r/rkai8tb4k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ub2fljlmr"/><path class="qhgiq31ly"/><path class="bbyto-bgd"/><path class="rkai8tb4k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:hierarchy-3-bulk"} {...others} />);
}

export default Component;
