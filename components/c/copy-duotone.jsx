import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/f/fhh3i9tjq.css';
import '../../css/q/q5ung9bzg.css';
import '../../css/v/vfq7_7z3l.css';
import '../../css/r/r0v6edbyx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="fhh3i9tjq"/><path class="q5ung9bzg"/></g><path class="vfq7_7z3l"/><path class="r0v6edbyx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:copy-duotone"} {...others} />);
}

export default Component;
