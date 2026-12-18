import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qjc4kubqp.css';
import '../../css/y/yiog35bvr.css';
import '../../css/x/x6bcchvrf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qjc4kubqp"/><path class="yiog35bvr"/><path class="x6bcchvrf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:double-chevron-right-circle"} {...others} />);
}

export default Component;
