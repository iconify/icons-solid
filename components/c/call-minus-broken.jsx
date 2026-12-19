import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zel-v1vxz.css';
import '../../css/j/jxhgo-syj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zel-v1vxz"/><path class="jxhgo-syj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:call-minus-broken"} {...others} />);
}

export default Component;
