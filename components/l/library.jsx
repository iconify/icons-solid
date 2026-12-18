import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/uwcra4ogo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="uwcra4ogo"/><line x1="3" x2="21" y1="20.75" y2="20.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:library"} {...others} />);
}

export default Component;
