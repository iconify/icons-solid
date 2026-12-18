import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/emb5gsb9d.css';
import '../../css/m/mieitetne.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="emb5gsb9d"/><line x1="8.5" x2="15.5" y1="11" y2="11"/><path class="mieitetne"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:tab-search"} {...others} />);
}

export default Component;
