import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/orh5d1bci.css';
import '../../css/h/h370cubqe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="orh5d1bci"/><path class="h370cubqe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:princess"} {...others} />);
}

export default Component;
