import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cw36_6mco.css';
import '../../css/e/e8r78ac4q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="cw36_6mco"/><path class="e8r78ac4q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:chart-line-multiple"} {...others} />);
}

export default Component;
