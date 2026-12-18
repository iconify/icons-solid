import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/t34_rx7uv.css';
import '../../css/y/yae8edrei.css';
import '../../css/c/cnbbt_uvc.css';
import '../../css/c/cwvp000lf.css';
import '../../css/q/qk9p_eb_k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="t34_rx7uv"/><circle class="yae8edrei"/><circle class="cnbbt_uvc"/><circle class="cwvp000lf"/><circle class="qk9p_eb_k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:flute"} {...others} />);
}

export default Component;
