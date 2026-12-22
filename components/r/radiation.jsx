import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/ztu-supbw.css';
import '../../css/s/sa68_ub_g.css';
import '../../css/t/tat75pymz.css';
import '../../css/a/a2bssgbwd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="ztu-supbw"/><path class="sa68_ub_g"/><path class="tat75pymz"/><path class="a2bssgbwd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:radiation"} {...others} />);
}

export default Component;
