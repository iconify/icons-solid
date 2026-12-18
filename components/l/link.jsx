import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zf3dmdbkg.css';
import '../../css/i/i3swwzply.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zf3dmdbkg"/><path class="i3swwzply"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:link"} {...others} />);
}

export default Component;
