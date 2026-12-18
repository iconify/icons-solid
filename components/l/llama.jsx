import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kozx64joa.css';
import '../../css/q/qdgpjvbki.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kozx64joa"/><path class="qdgpjvbki"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:llama"} {...others} />);
}

export default Component;
