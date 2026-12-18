import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bxv4vubes.css';
import '../../css/c/c7-8x-_-k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bxv4vubes"/><path class="c7-8x-_-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:tabs"} {...others} />);
}

export default Component;
