import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/y/y3m9vcc8r.css';
import '../../css/g/g_m7zpb3l.css';
import '../../css/a/af8g9_vfb.css';
import '../../css/x/xylxbi68f.css';
import '../../css/n/nxxpsub0e.css';
import '../../css/c/cki_g2n3o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="y3m9vcc8r"/><path class="g_m7zpb3l wm-shine"/><path class="af8g9_vfb wm-k"/><path class="wm-a xylxbi68f"/><path class="nxxpsub0e wm-s"/><path class="cki_g2n3o wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:pencil-off"} {...others} />);
}

export default Component;
