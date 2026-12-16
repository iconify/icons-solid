import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/i/ir0it-bct.css';
import '../../css/m/mx0ir27no.css';
import '../../css/k/k-o4cq-7i.css';
import '../../css/a/ahp-7xo1p.css';
import '../../css/e/e4ehvrk0f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="ir0it-bct"/><path class="mx0ir27no"/><path class="k-o4cq-7i wm-k"/><path class="ahp-7xo1p wm-a"/><path class="e4ehvrk0f wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:scan-eye"} {...others} />);
}

export default Component;
