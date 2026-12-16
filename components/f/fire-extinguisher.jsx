import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/v/vx2hsoubl.css';
import '../../css/z/zybyn6bzj.css';
import '../../css/k/kqz1agqyq.css';
import '../../css/z/zi51kubjc.css';
import '../../css/t/t_4nrpl5u.css';
import '../../css/g/gx1l8106r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="vx2hsoubl wm-shadow"/><path class="zybyn6bzj"/><path class="kqz1agqyq"/><path class="zi51kubjc"/><path class="t_4nrpl5u"/><path class="gx1l8106r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:fire-extinguisher"} {...others} />);
}

export default Component;
