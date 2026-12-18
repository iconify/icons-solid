import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y2jmhyb0q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="y2jmhyb0q"/><line x1="9" x2="15" y1="11.5" y2="9"/><line x1="9" x2="15" y1="15" y2="12.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:screw"} {...others} />);
}

export default Component;
