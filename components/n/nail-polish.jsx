import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/t91fbzb4n.css';
import '../../css/m/m6o_o7bik.css';
import '../../css/h/hhvabtu2m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="t91fbzb4n"/><rect class="m6o_o7bik"/><path class="hhvabtu2m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:nail-polish"} {...others} />);
}

export default Component;
