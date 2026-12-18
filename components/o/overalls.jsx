import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/a407psbyu.css';
import '../../css/m/myioyvw6t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="8" x2="8" y1="3" y2="8.5"/><line x1="16" x2="16" y1="3" y2="8.5"/><path class="a407psbyu"/><path class="myioyvw6t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:overalls"} {...others} />);
}

export default Component;
