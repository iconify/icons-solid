import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qb07acbtt.css';
import '../../css/l/l_vmin4rb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qb07acbtt"/><line x1="3" x2="21" y1="12" y2="12"/><line x1="7.5" x2="6.5" y1="18.5" y2="20.75"/><line x1="16.5" x2="17.5" y1="18.5" y2="20.75"/><path class="l_vmin4rb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:bathtub"} {...others} />);
}

export default Component;
