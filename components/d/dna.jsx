import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/l/l09831bjg.css';
import '../../css/a/arksnfbut.css';
import '../../css/l/ltx8_vfty.css';
import '../../css/d/dapw94thi.css';
import '../../css/k/kie788biz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="l09831bjg"/><path class="arksnfbut wm-shine"/><path class="ltx8_vfty wm-k"/><path class="dapw94thi wm-a"/><path class="kie788biz wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:dna"} {...others} />);
}

export default Component;
