import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tazu88b2p.css';
import '../../css/r/rsw6l3bjo.css';
import '../../css/n/nxlwbobkc.css';
import '../../css/r/rvbqmsb1k.css';
import '../../css/a/aavstb47x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="tazu88b2p"/><path class="rsw6l3bjo"/><path class="nxlwbobkc"/><path class="rvbqmsb1k"/><path class="aavstb47x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:message-search-bulk"} {...others} />);
}

export default Component;
