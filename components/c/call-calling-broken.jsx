import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zel-v1vxz.css';
import '../../css/u/ukjc8obaf.css';
import '../../css/c/cp-frklkg.css';
import '../../css/b/bhlp6nbno.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zel-v1vxz"/><path class="ukjc8obaf"/><path class="cp-frklkg"/><path class="bhlp6nbno"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:call-calling-broken"} {...others} />);
}

export default Component;
