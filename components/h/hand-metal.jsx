import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/exwrc0-ch.css';
import '../../css/i/irs9b6bpg.css';
import '../../css/n/nxqii7dyw.css';
import '../../css/l/lrmterbts.css';
import '../../css/p/p7sh40mqb.css';
import '../../css/e/e08tabcsq.css';
import '../../css/y/ytd44p_5c.css';
import '../../css/z/zepdw60jo.css';
import '../../css/j/jdnstb5yc.css';
import '../../css/n/n29ak1bwq.css';
import '../../css/a/a3zvcbl9a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="exwrc0-ch"><path class="irs9b6bpg wm-shadow"/><path class="nxqii7dyw wm-shadow"/><path class="lrmterbts wm-shadow"/><path class="p7sh40mqb wm-shadow"/><path class="e08tabcsq wm-shadow"/><path class="wm-k ytd44p_5c"/><path class="wm-k zepdw60jo"/><path class="jdnstb5yc wm-k"/><path class="n29ak1bwq wm-shadow"/><path class="a3zvcbl9a wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:hand-metal"} {...others} />);
}

export default Component;
