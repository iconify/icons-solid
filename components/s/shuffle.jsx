import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dzpl5nbvr.css';
import '../../css/x/x5dhqgrmg.css';
import '../../css/d/d1e7m7nar.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dzpl5nbvr"/><path class="x5dhqgrmg"/><path class="d1e7m7nar"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:shuffle"} {...others} />);
}

export default Component;
