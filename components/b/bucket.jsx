import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/j3mam9bse.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="j3mam9bse"/><line x1="5" x2="19" y1="12.75" y2="12.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:bucket"} {...others} />);
}

export default Component;
