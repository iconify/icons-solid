import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/skt8xiv2c.css';
import '../../css/m/m3s1ukb7x.css';
import '../../css/h/hm9sqacoz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="skt8xiv2c"/><circle class="m3s1ukb7x"/><path class="hm9sqacoz"/><line x1="7.5" x2="16.5" y1="17" y2="17"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:payroll"} {...others} />);
}

export default Component;
