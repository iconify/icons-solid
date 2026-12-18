import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/ab71687ny.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="ab71687ny"/><line x1="10.5" x2="13.5" y1="18" y2="18"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:tablet"} {...others} />);
}

export default Component;
