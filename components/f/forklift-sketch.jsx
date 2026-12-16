import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/n/nr-ofac1o.css';
import '../../css/k/k9zaw8b0t.css';
import '../../css/h/ha-4avb9m.css';
import '../../css/n/n2umvp_3z.css';
import '../../css/y/ysxhrrbsh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="nr-ofac1o"/><path class="k9zaw8b0t wm-k"/><path class="ha-4avb9m wm-a"/><path class="n2umvp_3z wm-k"/><path class="wm-a ysxhrrbsh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:forklift-sketch"} {...others} />);
}

export default Component;
