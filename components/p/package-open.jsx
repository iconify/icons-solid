import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/stlc8pbzs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="stlc8pbzs"/><line x1="10.5" x2="13.5" y1="14" y2="14"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:package-open"} {...others} />);
}

export default Component;
