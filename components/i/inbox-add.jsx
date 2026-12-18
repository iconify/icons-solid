import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/p37xhb2ss.css';
import '../../css/m/mw5shkcub.css';
import '../../css/s/sgfw_s7za.css';
import '../../css/r/r0u7un0we.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="p37xhb2ss"/><path class="mw5shkcub"/><path class="sgfw_s7za"/><path class="r0u7un0we"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:inbox-add"} {...others} />);
}

export default Component;
