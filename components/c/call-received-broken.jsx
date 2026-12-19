import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zel-v1vxz.css';
import '../../css/e/ek385nbgt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zel-v1vxz"/><path class="ek385nbgt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:call-received-broken"} {...others} />);
}

export default Component;
