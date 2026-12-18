import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/irlp8cbso.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="irlp8cbso"/><line x1="7.5" x2="16.5" y1="15.25" y2="15.25"/><line x1="7.5" x2="16.5" y1="18" y2="18"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:garage"} {...others} />);
}

export default Component;
