import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/q/qx0cr8bab.css';
import '../../css/q/qvsyyfbps.css';
import '../../css/j/j61kmeozn.css';
import '../../css/p/pxgrn4llj.css';
import '../../css/c/c-ir_abyp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="qx0cr8bab wm-k"/><path class="qvsyyfbps wm-a"/><path class="j61kmeozn wm-shadow"/><path class="pxgrn4llj wm-k"/><path class="c-ir_abyp wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:tablet-smartphone-engrave"} {...others} />);
}

export default Component;
