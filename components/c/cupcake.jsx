import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fj7--obdx.css';
import '../../css/a/a1xe22byc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fj7--obdx"/><line x1="9.75" x2="10.25" y1="13" y2="21"/><line x1="14.25" x2="13.75" y1="13" y2="21"/><path class="a1xe22byc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cupcake"} {...others} />);
}

export default Component;
