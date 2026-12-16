import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/u/unwb0bbtp.css';
import '../../css/d/dfu_5tbui.css';
import '../../css/m/mqm5_db4q.css';
import '../../css/r/rtw6a569e.css';
import '../../css/o/o6c6pob5t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="unwb0bbtp"/><path class="dfu_5tbui wm-shadow"/><path class="mqm5_db4q"/><path class="rtw6a569e wm-a"/><path class="o6c6pob5t wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:octopus-engrave"} {...others} />);
}

export default Component;
