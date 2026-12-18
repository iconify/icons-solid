import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dwuxjkbqe.css';
import '../../css/n/nhuwnqb4c.css';
import '../../css/q/qxdcwkboq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="dwuxjkbqe"/><path class="nhuwnqb4c"/><rect class="qxdcwkboq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:format-painter"} {...others} />);
}

export default Component;
