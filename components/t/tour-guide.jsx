import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xr83qobom.css';
import '../../css/t/tvujt6bwb.css';
import '../../css/z/z3sqs19vv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="xr83qobom"/><path class="tvujt6bwb"/><line x1="12.25" x2="16.5" y1="17" y2="13"/><line x1="16.5" x2="16.5" y1="3.25" y2="15"/><path class="z3sqs19vv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:tour-guide"} {...others} />);
}

export default Component;
