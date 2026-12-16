import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xe3l9kbjp.css';
import '../../css/v/vxo2pwbrq.css';
import '../../css/h/hmy_6vb6a.css';
import '../../css/u/uw099bb7j.css';
import '../../css/m/mgj_r9ibh.css';
import '../../css/c/cxua65b7p.css';
import '../../css/b/bacorsfwx.css';
import '../../css/j/jxi80bbij.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="wm-k xe3l9kbjp"/><path class="vxo2pwbrq wm-k"/><path class="hmy_6vb6a wm-k"/><path class="uw099bb7j wm-k"/><path class="mgj_r9ibh wm-shine"/><path class="cxua65b7p wm-k"/><path class="bacorsfwx wm-k"/><path class="jxi80bbij wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-utsav:lasso"} {...others} />);
}

export default Component;
