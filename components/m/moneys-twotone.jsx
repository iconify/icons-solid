import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/t/ten8y4brz.css';
import '../../css/k/k982jc-5m.css';
import '../../css/h/hnlsggo_y.css';
import '../../css/d/d_r4l10vu.css';
import '../../css/f/fca8gccwd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="ten8y4brz"/><path class="k982jc-5m"/><path class="hnlsggo_y"/><path class="d_r4l10vu"/><path class="fca8gccwd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:moneys-twotone"} {...others} />);
}

export default Component;
