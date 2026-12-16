import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/o/o549mhbmf.css';
import '../../css/x/x4avexb5z.css';
import '../../css/m/m0rzqfbsp.css';
import '../../css/q/q7tjekyuu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="o549mhbmf"/><path class="wm-k x4avexb5z"/><path class="m0rzqfbsp wm-k"/><path class="q7tjekyuu wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:red-envelope-sketch"} {...others} />);
}

export default Component;
