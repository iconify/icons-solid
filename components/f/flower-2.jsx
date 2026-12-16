import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/z/zzwi0bbhb.css';
import '../../css/f/f19s7ns_r.css';
import '../../css/r/rmtt42ygi.css';
import '../../css/u/ubvzsyafl.css';
import '../../css/x/xmpy1xw8j.css';
import '../../css/g/gtldupbrn.css';
import '../../css/k/k6yekh11c.css';
import '../../css/e/e78aucc9y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="zzwi0bbhb"/><path class="f19s7ns_r"/><path class="rmtt42ygi wm-shine"/><path class="ubvzsyafl wm-k"/><path class="wm-a xmpy1xw8j"/><path class="gtldupbrn"/><path class="k6yekh11c"/><path class="e78aucc9y wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:flower-2"} {...others} />);
}

export default Component;
