import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qjc4kubqp.css';
import '../../css/j/jowwnoefw.css';
import '../../css/d/dqb8fcb6d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qjc4kubqp"/><path class="jowwnoefw"/><path class="dqb8fcb6d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:double-chevron-down-circle"} {...others} />);
}

export default Component;
