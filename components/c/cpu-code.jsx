import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nyc7zsboz.css';
import '../../css/t/tvjjcyb-q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="nyc7zsboz"/><path class="tvjjcyb-q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cpu-code"} {...others} />);
}

export default Component;
