import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/w/w2jaaeb1z.css';
import '../../css/a/a09llgb0o.css';
import '../../css/u/u776a9bij.css';
import '../../css/e/edwmgwuup.css';
import '../../css/z/zk0cu5r_l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="w2jaaeb1z"/><path class="a09llgb0o wm-k"/><path class="u776a9bij wm-k"/><path class="edwmgwuup wm-a"/><path class="wm-k zk0cu5r_l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:stroller-sketch"} {...others} />);
}

export default Component;
