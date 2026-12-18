import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/r7owibb2e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="r7owibb2e"/><line x1="7" x2="6" y1="11" y2="6"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:pencil-cup"} {...others} />);
}

export default Component;
