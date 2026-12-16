import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/s/smr8di9-a.css';
import '../../css/n/ncl4qmbwp.css';
import '../../css/q/qltg_bkox.css';
import '../../css/n/n__gcxmbj.css';
import '../../css/x/xi9zs1gee.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="smr8di9-a"/><path class="ncl4qmbwp wm-k"/><path class="qltg_bkox wm-a"/><path class="n__gcxmbj wm-k"/><path class="wm-a xi9zs1gee"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:message-circle-warning-sketch"} {...others} />);
}

export default Component;
