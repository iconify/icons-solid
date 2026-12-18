import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/t93djpbxh.css';
import '../../css/l/ll0f1-b-p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="t93djpbxh"/><path class="ll0f1-b-p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:playing-cards"} {...others} />);
}

export default Component;
