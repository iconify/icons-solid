import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gy85065lx.css';
import '../../css/u/u7sjykb1e.css';
import '../../css/o/onyqr8g1f.css';
import '../../css/k/k5kyrdbtr.css';
import '../../css/c/cwy94jbcj.css';
import '../../css/b/bf6as03li.css';
import '../../css/u/ukeltl27a.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="gy85065lx"/><path class="u7sjykb1e"/><path class="onyqr8g1f"/><path class="k5kyrdbtr"/><path class="cwy94jbcj"/><path class="bf6as03li"/><path class="ukeltl27a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:sk-1x1"} {...others} />);
}

export default Component;
