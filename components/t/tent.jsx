import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/t1lg_lb8i.css';
import '../../css/u/u56sy5bbe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="t1lg_lb8i"/><line x1="2.75" x2="21.25" y1="20" y2="20"/><path class="u56sy5bbe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:tent"} {...others} />);
}

export default Component;
