import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/f/fc2o_zzun.css';
import '../../css/j/jfyv8ccod.css';
import '../../css/w/we1o4actj.css';
import '../../css/l/lg-8n1num.css';
import '../../css/b/bk20mrkfk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="fc2o_zzun"/><path class="jfyv8ccod"/><path class="we1o4actj wm-shine"/><path class="lg-8n1num wm-k"/><path class="bk20mrkfk wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:square-play"} {...others} />);
}

export default Component;
