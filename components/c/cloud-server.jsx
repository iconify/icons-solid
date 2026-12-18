import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/eminad_tm.css';
import '../../css/h/hlszm_b4p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="eminad_tm"/><line x1="12" x2="12" y1="12.5" y2="15"/><rect class="hlszm_b4p"/><line x1="6.5" x2="10" y1="18" y2="18"/><line x1="14" x2="17.5" y1="18" y2="18"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cloud-server"} {...others} />);
}

export default Component;
