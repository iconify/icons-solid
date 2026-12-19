import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/j/j_6kux34h.css';
import '../../css/a/ac6h4sb9p.css';
import '../../css/e/e4gohnb0p.css';
import '../../css/t/t5c_idduv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="j_6kux34h"/><path class="ac6h4sb9p"/><path class="e4gohnb0p"/><path class="t5c_idduv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:subtitle-outline"} {...others} />);
}

export default Component;
