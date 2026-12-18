import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kyt3uvpuz.css';
import '../../css/n/n7c5-3b6r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kyt3uvpuz"/><path class="n7c5-3b6r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:chats"} {...others} />);
}

export default Component;
