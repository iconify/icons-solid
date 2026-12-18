import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/k9g7d5gom.css';
import '../../css/e/ef1-ax48n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="k9g7d5gom"/><line x1="9.67" x2="13.06" y1="13.24" y2="17.58"/><line x1="14.33" x2="10.94" y1="13.24" y2="17.58"/><path class="ef1-ax48n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:maracas"} {...others} />);
}

export default Component;
