import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/y/yd1mj0bvi.css';
import '../../css/o/ol-kpp5cg.css';
import '../../css/r/rctse_zav.css';
import '../../css/u/uvtdwccju.css';
import '../../css/q/qr4ochb5c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="wm-k yd1mj0bvi"/><path class="ol-kpp5cg wm-s"/><path class="rctse_zav wm-shadow"/><path class="uvtdwccju wm-k"/><path class="qr4ochb5c wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:keyboard-off-engrave"} {...others} />);
}

export default Component;
