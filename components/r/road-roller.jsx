import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u97r39i7b.css';
import '../../css/r/r7ssinb_h.css';
import '../../css/n/nvmv6t_gw.css';
import '../../css/u/u5xs2pb0d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="u97r39i7b"/><path class="r7ssinb_h"/><circle class="nvmv6t_gw"/><path class="u5xs2pb0d"/><line x1="12.75" x2="21" y1="5.5" y2="5.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:road-roller"} {...others} />);
}

export default Component;
