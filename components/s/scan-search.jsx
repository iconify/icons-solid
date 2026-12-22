import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/p/pmbw8gbbj.css';
import '../../css/o/obos4gm_k.css';
import '../../css/k/k8s-o0b9y.css';
import '../../css/k/kr1e_q99v.css';
import '../../css/b/bjvr3rbip.css';
import '../../css/v/v-z3hrb6t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="pmbw8gbbj"/><path class="obos4gm_k"/><path class="k8s-o0b9y"/><path class="kr1e_q99v"/><path class="bjvr3rbip"/><path class="v-z3hrb6t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:scan-search"} {...others} />);
}

export default Component;
