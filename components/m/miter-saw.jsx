import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rwo35--mh.css';
import '../../css/l/l4ftdub-c.css';
import '../../css/p/pmou_cbko.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rwo35--mh"/><circle class="l4ftdub-c"/><path class="pmou_cbko"/><line x1="14.5" x2="17.5" y1="4.75" y2="2.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:miter-saw"} {...others} />);
}

export default Component;
