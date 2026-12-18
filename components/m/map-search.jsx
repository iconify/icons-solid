import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/ti369_cwe.css';
import '../../css/h/hp0uvqbwq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ti369_cwe"/><line x1="9" x2="9" y1="4" y2="17.5"/><path class="hp0uvqbwq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:map-search"} {...others} />);
}

export default Component;
