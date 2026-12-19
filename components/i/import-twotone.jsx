import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/l/l-ps64z6f.css';
import '../../css/l/l0lmomi-d.css';
import '../../css/t/t39c5ebio.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><g class="n52mgrb1s"><path class="l-ps64z6f"/><path class="l0lmomi-d"/></g><path class="t39c5ebio"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:import-twotone"} {...others} />);
}

export default Component;
