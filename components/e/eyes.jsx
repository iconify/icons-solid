import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/x_3l3pbhh.css';
import '../../css/f/fz_kb7b0z.css';
import '../../css/h/h4wv30brt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="x_3l3pbhh"/><circle class="fz_kb7b0z"/><circle class="h4wv30brt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:eyes"} {...others} />);
}

export default Component;
