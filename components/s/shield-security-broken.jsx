import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/h7fq3z3sj.css';
import '../../css/j/jrxwwdrxe.css';
import '../../css/p/po7410n6h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="h7fq3z3sj"/><path class="jrxwwdrxe"/><path class="po7410n6h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:shield-security-broken"} {...others} />);
}

export default Component;
