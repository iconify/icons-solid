import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pigkl8b5a.css';
import '../../css/c/c0ytbrbtr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="pigkl8b5a"/><path class="c0ytbrbtr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:tv"} {...others} />);
}

export default Component;
