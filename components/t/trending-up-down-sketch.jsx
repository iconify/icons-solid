import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/r/rhfja-bqw.css';
import '../../css/r/rvmfcfb7b.css';
import '../../css/q/qu3_ugb5r.css';
import '../../css/q/q9onlippt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="rhfja-bqw wm-k"/><path class="rvmfcfb7b wm-a"/><path class="qu3_ugb5r wm-k"/><path class="q9onlippt wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:trending-up-down-sketch"} {...others} />);
}

export default Component;
