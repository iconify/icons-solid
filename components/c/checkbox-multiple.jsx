import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/adqxhqbvn.css';
import '../../css/l/ly7scms6x.css';
import '../../css/c/c2h68eb_p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="adqxhqbvn"/><path class="ly7scms6x"/><path class="c2h68eb_p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:checkbox-multiple"} {...others} />);
}

export default Component;
