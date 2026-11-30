import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/ylrmp3b-l.css';
import '../../css/f/f1t2ze0jc.css';
import '../../css/o/o6jfyzpxm.css';
import '../../css/f/fz04ghbpm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ylrmp3b-l"/><path class="f1t2ze0jc"/><path class="o6jfyzpxm"/><path class="fz04ghbpm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:house-plug"} {...others} />);
}

export default Component;
