import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/t/t3eepvbcp.css';
import '../../css/l/lpml80bui.css';
import '../../css/q/qx87klytj.css';
import '../../css/i/ixn3-dbar.css';
import '../../css/m/m42nm4k5s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="t3eepvbcp"/><path class="lpml80bui wm-k"/><path class="qx87klytj wm-a"/><path class="ixn3-dbar wm-k"/><path class="m42nm4k5s wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:map-pin-house-sketch"} {...others} />);
}

export default Component;
