import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/uys4n6buq.css';
import '../../css/n/nkqgr5t4b.css';
import '../../css/p/pbcadnbiu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="uys4n6buq"/><path class="nkqgr5t4b"/><path class="pbcadnbiu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:speedometer-outline"} {...others} />);
}

export default Component;
