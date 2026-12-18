import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/q00lchbyi.css';
import '../../css/y/y7yiddb6n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="q00lchbyi"/><path class="y7yiddb6n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hacksaw"} {...others} />);
}

export default Component;
