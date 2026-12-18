import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/skt8xiv2c.css';
import '../../css/d/dzhf1bb5d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="skt8xiv2c"/><line x1="8.5" x2="8.5" y1="3" y2="21"/><path class="dzhf1bb5d"/><line x1="11.5" x2="16.5" y1="14.5" y2="14.5"/><line x1="11.5" x2="16.5" y1="17.75" y2="17.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:ledger"} {...others} />);
}

export default Component;
