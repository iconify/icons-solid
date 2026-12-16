import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/o/oxg6g2lve.css';
import '../../css/h/h39l43b0n.css';
import '../../css/j/jmcjcsfkf.css';
import '../../css/d/d61z-t2fp.css';
import '../../css/y/ynena5bia.css';
import '../../css/d/d44550s_p.css';
import '../../css/a/azs93cote.css';
import '../../css/f/f7fvc54hl.css';
import '../../css/e/eo2rbwbhf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="oxg6g2lve"/><path class="h39l43b0n wm-k"/><path class="jmcjcsfkf wm-a"/><path class="d61z-t2fp"/><path class="ynena5bia"/><path class="d44550s_p"/><path class="azs93cote wm-s"/><path class="f7fvc54hl wm-s"/><path class="eo2rbwbhf wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:holi-splash"} {...others} />);
}

export default Component;
