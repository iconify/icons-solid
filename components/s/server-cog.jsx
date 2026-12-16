import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/q/qevnto7eo.css';
import '../../css/j/jbx8ahbdi.css';
import '../../css/w/wudebbv2n.css';
import '../../css/f/f10p9pb3h.css';
import '../../css/e/evo4n0blh.css';
import '../../css/x/xnx5tk3id.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="qevnto7eo"/><path class="jbx8ahbdi wm-s"/><path class="wm-shine wudebbv2n"/><path class="f10p9pb3h wm-k"/><path class="evo4n0blh wm-a"/><path class="wm-s xnx5tk3id"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:server-cog"} {...others} />);
}

export default Component;
