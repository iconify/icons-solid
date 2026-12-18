import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fk2h9t0eg.css';
import '../../css/u/u5yk1nbnt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fk2h9t0eg"/><path class="u5yk1nbnt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:chart-pie"} {...others} />);
}

export default Component;
