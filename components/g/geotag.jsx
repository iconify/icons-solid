import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/os7_yv9mf.css';
import '../../css/s/spapblb_s.css';
import '../../css/k/kl2x9obnz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="os7_yv9mf"/><circle class="spapblb_s"/><path class="kl2x9obnz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:geotag"} {...others} />);
}

export default Component;
