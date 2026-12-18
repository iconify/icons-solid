import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/l6g_bpbss.css';
import '../../css/r/rdrr-lb6b.css';
import '../../css/l/lq_i5tsle.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="l6g_bpbss"/><circle class="rdrr-lb6b"/><path class="lq_i5tsle"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cherry-blossom"} {...others} />);
}

export default Component;
