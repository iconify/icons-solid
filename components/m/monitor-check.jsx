import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/d/d901n1bwp.css';
import '../../css/k/kk-jk9kcn.css';
import '../../css/y/ygpwdxjnd.css';
import '../../css/d/dfcchizmf.css';
import '../../css/i/if4g_vyis.css';
import '../../css/m/mgkay9bji.css';
import '../../css/c/cgwnmxzxj.css';
import '../../css/o/ot-urbcfv.css';
import '../../css/s/sbqkrjb0f.css';
import '../../css/o/oo55ljblc.css';
import '../../css/f/f5yj40boe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="d901n1bwp wm-a"/><path class="kk-jk9kcn wm-a"/><path class="wm-a ygpwdxjnd"/><path class="dfcchizmf wm-k"/><path class="if4g_vyis wm-k"/><path class="mgkay9bji wm-k"/><path class="cgwnmxzxj wm-k"/><path class="ot-urbcfv wm-shine"/><path class="sbqkrjb0f wm-s"/><path class="oo55ljblc wm-s"/><path class="f5yj40boe wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-anime:monitor-check"} {...others} />);
}

export default Component;
