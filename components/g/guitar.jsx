import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xdogdbc0s.css';
import '../../css/b/bnm49obam.css';
import '../../css/x/xd7ydoxnv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xdogdbc0s"/><circle class="bnm49obam"/><path class="xd7ydoxnv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:guitar"} {...others} />);
}

export default Component;
