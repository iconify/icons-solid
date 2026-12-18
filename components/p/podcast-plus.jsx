import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yvz9c8brq.css';
import '../../css/d/dueoc2baa.css';
import '../../css/d/du5ivbcjw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="yvz9c8brq"/><path class="dueoc2baa"/><path class="du5ivbcjw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:podcast-plus"} {...others} />);
}

export default Component;
