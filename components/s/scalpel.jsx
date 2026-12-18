import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/e_ejxdbfn.css';
import '../../css/d/d6yjlkb1n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="e_ejxdbfn"/><path class="d6yjlkb1n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:scalpel"} {...others} />);
}

export default Component;
