import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qtu1syx7m.css';
import '../../css/w/w1w3wli_m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="qtu1syx7m"/><path class="w1w3wli_m"/><line x1="10.25" x2="10.25" y1="12.75" y2="17"/><line x1="13.75" x2="13.75" y1="12.75" y2="17"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:pet-carrier"} {...others} />);
}

export default Component;
