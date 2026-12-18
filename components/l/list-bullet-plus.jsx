import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/v5_i37edq.css';
import '../../css/u/udjc14p8n.css';
import '../../css/h/h3wl0obsm.css';
import '../../css/j/jhbf7yxki.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="v5_i37edq"/><circle class="udjc14p8n"/><circle class="h3wl0obsm"/><line x1="9" x2="20" y1="6" y2="6"/><path class="jhbf7yxki"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:list-bullet-plus"} {...others} />);
}

export default Component;
