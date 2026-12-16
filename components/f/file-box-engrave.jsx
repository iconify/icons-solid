import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/t/tfxetmbht.css';
import '../../css/g/gwmckxxys.css';
import '../../css/o/olh21jifq.css';
import '../../css/v/vp3_m3b5w.css';
import '../../css/t/ttc0nzbmo.css';
import '../../css/q/q9d221vsk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="tfxetmbht wm-k"/><path class="gwmckxxys wm-a"/><path class="olh21jifq wm-shadow"/><path class="vp3_m3b5w wm-k"/><path class="ttc0nzbmo wm-a"/><path class="q9d221vsk wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:file-box-engrave"} {...others} />);
}

export default Component;
