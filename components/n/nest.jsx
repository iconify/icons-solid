import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pinwfrgwy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="pinwfrgwy"/><line x1="4.4" x2="19.6" y1="16.25" y2="16.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:nest"} {...others} />);
}

export default Component;
