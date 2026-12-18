import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/v1-phdbxr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="v1-phdbxr"/><line x1="3.5" x2="20.5" y1="8.5" y2="8.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:underwear"} {...others} />);
}

export default Component;
