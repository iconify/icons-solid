import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/l/l-ytb91qx.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/c/cfu2lu2-k.css';
import '../../css/i/ihlf9lbkx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="l-ytb91qx"/><g class="n52mgrb1s"><path class="cfu2lu2-k"/><path class="ihlf9lbkx"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:tag-cross-twotone"} {...others} />);
}

export default Component;
