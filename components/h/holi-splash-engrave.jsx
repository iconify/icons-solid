import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/z/zmxg24fwr.css';
import '../../css/n/na32hq9ss.css';
import '../../css/o/o0nz47bpi.css';
import '../../css/r/rdw3zdb2m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="wm-k zmxg24fwr"/><path class="na32hq9ss wm-shadow"/><path class="o0nz47bpi wm-k"/><path class="rdw3zdb2m wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:holi-splash-engrave"} {...others} />);
}

export default Component;
