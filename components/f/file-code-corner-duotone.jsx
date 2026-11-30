import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/m5w_wibex.css';
import '../../css/z/zje_pcbst.css';
import '../../css/b/boz1ay-3b.css';
import '../../css/t/tp3ptcb1k.css';
import '../../css/q/qj1cszbri.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="m5w_wibex"/><path class="zje_pcbst"/><path class="boz1ay-3b"/><path class="tp3ptcb1k"/><path class="qj1cszbri"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:file-code-corner-duotone"} {...others} />);
}

export default Component;
