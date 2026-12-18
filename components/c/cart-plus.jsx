import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/st5fz1hyq.css';
import '../../css/q/q0jc8obxd.css';
import '../../css/o/o26qfqbho.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="st5fz1hyq"/><circle class="q0jc8obxd"/><circle class="o26qfqbho"/><line x1="13" x2="13" y1="9.5" y2="13"/><line x1="11.25" x2="14.75" y1="11.25" y2="11.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cart-plus"} {...others} />);
}

export default Component;
