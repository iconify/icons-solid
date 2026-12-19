import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/a/ah2g7tbvz.css';
import '../../css/a/at-dth8cz.css';
import '../../css/e/eeazckbdg.css';
import '../../css/p/pslrqyb1m.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="ah2g7tbvz"/><path class="at-dth8cz"/><path class="eeazckbdg"/><path class="pslrqyb1m"/><path class="ey-iqibqg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:repeat-circle"} {...others} />);
}

export default Component;
