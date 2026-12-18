import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/ru-2f5b_l.css';
import '../../css/i/if-7g3bid.css';
import '../../css/o/o9gyqbdyk.css';
import '../../css/r/rkucoccwp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="ru-2f5b_l"/><path class="if-7g3bid"/><circle class="o9gyqbdyk"/><path class="rkucoccwp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:rubber-duck"} {...others} />);
}

export default Component;
