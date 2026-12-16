import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/c/cj_fv2bbf.css';
import '../../css/c/cf3uzcrzx.css';
import '../../css/v/vr719mtpn.css';
import '../../css/x/xclfmwiju.css';
import '../../css/o/oz-3sgw2s.css';
import '../../css/t/tgjlk-qqh.css';
import '../../css/n/nufwbmbhe.css';
import '../../css/s/s7_c7cbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="cj_fv2bbf wm-deco"/><path class="cf3uzcrzx wm-deco"/><path class="vr719mtpn wm-k"/><path class="wm-a xclfmwiju"/><path class="oz-3sgw2s wm-s"/><path class="tgjlk-qqh wm-a"/><path class="nufwbmbhe wm-k"/><path class="s7_c7cbia wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:server-crash-blueprint"} {...others} />);
}

export default Component;
