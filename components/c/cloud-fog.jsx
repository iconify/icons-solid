import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/exwrc0-ch.css';
import '../../css/d/dq1m3rpjb.css';
import '../../css/w/wf01o8thm.css';
import '../../css/l/lxolf1b0m.css';
import '../../css/n/nkahwwb3i.css';
import '../../css/j/j2aqdjb6g.css';
import '../../css/y/y1ugr5num.css';
import '../../css/e/e32x17b0x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="exwrc0-ch"><path class="dq1m3rpjb wm-shadow"/><path class="wf01o8thm wm-shadow"/><path class="lxolf1b0m wm-a"/><path class="nkahwwb3i wm-shadow"/><path class="j2aqdjb6g wm-k"/><path class="wm-a y1ugr5num"/><path class="e32x17b0x wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:cloud-fog"} {...others} />);
}

export default Component;
