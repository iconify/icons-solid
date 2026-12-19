import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/s/skomw9bge.css';
import '../../css/k/k049awboo.css';
import '../../css/h/hr-63-0lx.css';
import '../../css/m/mrkaqlbbx.css';
import '../../css/j/jzsvjwy_p.css';
import '../../css/g/gir-5ccwx.css';
import '../../css/t/t346tnkmo.css';
import '../../css/g/gyq0iokxt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="skomw9bge"/><path class="k049awboo"/><path class="hr-63-0lx"/><path class="mrkaqlbbx"/><path class="jzsvjwy_p"/><path class="gir-5ccwx"/><path class="t346tnkmo"/><path class="gyq0iokxt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:building-4-broken"} {...others} />);
}

export default Component;
