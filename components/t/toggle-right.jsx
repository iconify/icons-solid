import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/d/diaa925yf.css';
import '../../css/u/u6198gbpw.css';
import '../../css/a/a1a_zzbct.css';
import '../../css/v/vbjejdbwb.css';
import '../../css/h/hwf0jqgpu.css';
import '../../css/i/iv3ejnkns.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="diaa925yf wm-shadow"/><path class="u6198gbpw wm-shadow"/><path class="a1a_zzbct"/><path class="vbjejdbwb"/><path class="hwf0jqgpu"/><path class="iv3ejnkns wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:toggle-right"} {...others} />);
}

export default Component;
