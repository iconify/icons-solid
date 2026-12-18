import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/ns5ieyp6v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ns5ieyp6v"/><line x1="5.75" x2="18.25" y1="10.25" y2="10.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:vase"} {...others} />);
}

export default Component;
