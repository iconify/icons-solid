import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vxjyb5b-m.css';
import '../../css/s/s0bojacwy.css';
import '../../css/t/tzqeg188k.css';
import '../../css/n/nh_rrfbyj.css';
import '../../css/p/p_jcf4_oo.css';
import '../../css/g/ggmuwm74e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vxjyb5b-m"/><path class="s0bojacwy"/><path class="tzqeg188k"/><path class="nh_rrfbyj"/><path class="p_jcf4_oo"/><path class="ggmuwm74e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:mailbox"} {...others} />);
}

export default Component;
