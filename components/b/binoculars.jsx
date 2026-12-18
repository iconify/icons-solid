import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hqkoh_c6n.css';
import '../../css/z/zpstj4bhp.css';
import '../../css/p/p_ni59b0m.css';
import '../../css/u/unztxbb1d.css';
import '../../css/h/hf2jg-64g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hqkoh_c6n"/><path class="zpstj4bhp"/><path class="p_ni59b0m"/><path class="unztxbb1d"/><path class="hf2jg-64g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:binoculars"} {...others} />);
}

export default Component;
