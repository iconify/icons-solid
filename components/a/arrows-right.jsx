import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jyliaqtnz.css';
import '../../css/l/l200w8bhw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="4" x2="20" y1="7" y2="7"/><path class="jyliaqtnz"/><line x1="4" x2="20" y1="17" y2="17"/><path class="l200w8bhw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:arrows-right"} {...others} />);
}

export default Component;
