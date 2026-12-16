import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/h/hc946-5nu.css';
import '../../css/l/l3uhytb6s.css';
import '../../css/m/myo0c5ecm.css';
import '../../css/f/f-k5oeq-j.css';
import '../../css/r/rvud2-imi.css';
import '../../css/q/qcw5-cxqx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="hc946-5nu wm-deco"/><path class="l3uhytb6s wm-deco"/><path class="myo0c5ecm wm-k"/><path class="f-k5oeq-j wm-a"/><path class="rvud2-imi wm-s"/><path class="qcw5-cxqx wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:monitor-speaker-blueprint"} {...others} />);
}

export default Component;
