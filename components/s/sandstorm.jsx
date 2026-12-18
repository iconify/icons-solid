import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bspkb_b-j.css';
import '../../css/m/mcntnsfza.css';
import '../../css/s/slej1hkib.css';
import '../../css/b/b97ji25bg.css';
import '../../css/s/s4tmqub-d.css';
import '../../css/h/he_g3lb6k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bspkb_b-j"/><line x1="6.5" x2="18" y1="11.75" y2="11.75"/><path class="mcntnsfza"/><circle class="slej1hkib"/><circle class="b97ji25bg"/><circle class="s4tmqub-d"/><circle class="he_g3lb6k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:sandstorm"} {...others} />);
}

export default Component;
