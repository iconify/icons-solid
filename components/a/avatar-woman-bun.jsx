import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/h/hgcxjebbo.css';
import '../../css/k/k_yzbeqck.css';
import '../../css/j/jh9mgio8s.css';
import '../../css/u/uctran2lf.css';
import '../../css/i/i83u6zdug.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="hgcxjebbo"/><path class="k_yzbeqck"/><path class="jh9mgio8s wm-shine"/><path class="uctran2lf wm-k"/><path class="i83u6zdug wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:avatar-woman-bun"} {...others} />);
}

export default Component;
