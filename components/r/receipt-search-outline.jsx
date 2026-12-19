import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qlnfc2bel.css';
import '../../css/k/kdlqg094d.css';
import '../../css/u/u3uj1rahn.css';
import '../../css/x/xlsmkfbjl.css';
import '../../css/y/ylp01-7yc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="qlnfc2bel"/><path class="kdlqg094d"/><path class="u3uj1rahn"/><path class="xlsmkfbjl"/><path class="ylp01-7yc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:receipt-search-outline"} {...others} />);
}

export default Component;
