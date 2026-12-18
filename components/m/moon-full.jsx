import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/r/rr3xk-kui.css';
import '../../css/a/aliik7bql.css';
import '../../css/n/nrl5sv50k.css';
import '../../css/k/k2g_izbjq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="m4l-9ybuj"/><circle class="rr3xk-kui"/><circle class="aliik7bql"/><circle class="nrl5sv50k"/><circle class="k2g_izbjq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:moon-full"} {...others} />);
}

export default Component;
