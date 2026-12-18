import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sz8t-lb0o.css';
import '../../css/a/a8jdp_b9w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="4" x2="4" y1="3.5" y2="20.5"/><line x1="12" x2="12" y1="3.5" y2="20.5"/><line x1="20" x2="20" y1="3.5" y2="20.5"/><path class="sz8t-lb0o"/><path class="a8jdp_b9w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:chart-parallel"} {...others} />);
}

export default Component;
