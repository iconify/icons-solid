import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/sdglqwbbn.css';
import '../../css/s/sb2uc3jyt.css';
import '../../css/t/t01gydbmq.css';
import '../../css/o/oi5ltubmr.css';
import '../../css/e/ew6244cld.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="sdglqwbbn"/><path class="sb2uc3jyt"/><path class="t01gydbmq"/><path class="oi5ltubmr"/><path class="ew6244cld"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:arrow-square-outline"} {...others} />);
}

export default Component;
