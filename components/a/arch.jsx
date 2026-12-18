import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/ktu5bdu_b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ktu5bdu_b"/><line x1="3.5" x2="9" y1="11" y2="11"/><line x1="15" x2="20.5" y1="11" y2="11"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:arch"} {...others} />);
}

export default Component;
