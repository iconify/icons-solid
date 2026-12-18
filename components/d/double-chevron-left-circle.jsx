import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qjc4kubqp.css';
import '../../css/t/toxp_4b8s.css';
import '../../css/y/yz-a_7brb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qjc4kubqp"/><path class="toxp_4b8s"/><path class="yz-a_7brb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:double-chevron-left-circle"} {...others} />);
}

export default Component;
