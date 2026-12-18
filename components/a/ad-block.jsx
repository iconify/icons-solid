import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/aovzhq1id.css';
import '../../css/t/t_deyxbev.css';
import '../../css/t/tpfga3b8k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="aovzhq1id"/><path class="t_deyxbev"/><line x1="6.6" x2="9.9" y1="13.25" y2="13.25"/><path class="tpfga3b8k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:ad-block"} {...others} />);
}

export default Component;
