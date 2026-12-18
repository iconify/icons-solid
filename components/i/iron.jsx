import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rrt80abav.css';
import '../../css/c/ca18o5b9g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rrt80abav"/><circle class="ca18o5b9g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:iron"} {...others} />);
}

export default Component;
