import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/e/ei6kt1b3d.css';
import '../../css/m/mr2_hxfmt.css';
import '../../css/a/ana_x0bbe.css';
import '../../css/t/ta-6m6tvb.css';
import '../../css/j/jxdfyv-di.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="ei6kt1b3d"/><path class="mr2_hxfmt wm-k"/><path class="ana_x0bbe wm-a"/><path class="ta-6m6tvb wm-k"/><path class="jxdfyv-di wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:square-split-horizontal-sketch"} {...others} />);
}

export default Component;
