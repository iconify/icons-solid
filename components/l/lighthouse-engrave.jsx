import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/l/lt4qyzewz.css';
import '../../css/t/tpsb2118p.css';
import '../../css/a/acp1sibuh.css';
import '../../css/a/aghabdc3x.css';
import '../../css/r/rfrj91tvg.css';
import '../../css/a/a72-vcbbk.css';
import '../../css/u/uy9x_eb7x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="lt4qyzewz wm-k"/><path class="tpsb2118p wm-a"/><path class="acp1sibuh wm-s"/><path class="aghabdc3x wm-shadow"/><path class="rfrj91tvg wm-k"/><path class="a72-vcbbk wm-a"/><path class="uy9x_eb7x wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:lighthouse-engrave"} {...others} />);
}

export default Component;
