import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/kppahrb6z.css';
import '../../css/r/r8du128yl.css';
import '../../css/t/tuhs-wmlc.css';
import '../../css/r/rqilqkf1w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="kppahrb6z"/><path class="r8du128yl"/><path class="tuhs-wmlc"/><path class="rqilqkf1w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:microwave"} {...others} />);
}

export default Component;
