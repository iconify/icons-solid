import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/c1_83la3m.css';
import '../../css/z/zel-v1vxz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="c1_83la3m"/><path class="zel-v1vxz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:call-incoming-broken"} {...others} />);
}

export default Component;
