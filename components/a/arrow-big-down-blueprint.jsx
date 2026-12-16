import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/c/c23kv6xmi.css';
import '../../css/q/qknh7y9fu.css';
import '../../css/c/cf3uzcrzx.css';
import '../../css/r/r8pq1-bcp.css';
import '../../css/m/mwplf7_cr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="c23kv6xmi wm-deco"/><path class="qknh7y9fu wm-deco"/><path class="cf3uzcrzx wm-deco"/><path class="r8pq1-bcp"/><path class="mwplf7_cr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:arrow-big-down-blueprint"} {...others} />);
}

export default Component;
