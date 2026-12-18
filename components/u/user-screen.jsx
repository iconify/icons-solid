import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vdiesguhg.css';
import '../../css/g/gyndpd1qj.css';
import '../../css/d/drtvz1btn.css';
import '../../css/q/q5oj2rb6u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="vdiesguhg"/><path class="gyndpd1qj"/><circle class="drtvz1btn"/><path class="q5oj2rb6u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:user-screen"} {...others} />);
}

export default Component;
