import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/eytol-bfv.css';
import '../../css/y/yse52g4we.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="eytol-bfv"/><path class="yse52g4we"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:chats-plus"} {...others} />);
}

export default Component;
