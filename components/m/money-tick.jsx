import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yka4m0bpf.css';
import '../../css/e/e85xk6brb.css';
import '../../css/k/kz1r_bb-l.css';
import '../../css/c/cjtrwvb0j.css';
import '../../css/d/dgc7y3mck.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yka4m0bpf"/><path class="e85xk6brb"/><path class="kz1r_bb-l"/><path class="cjtrwvb0j"/><path class="dgc7y3mck"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:money-tick"} {...others} />);
}

export default Component;
