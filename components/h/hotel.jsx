import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/a_ohvxb4a.css';
import '../../css/t/t90q_ufbw.css';
import '../../css/d/du_-osbpd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="a_ohvxb4a wm-k"/><path class="t90q_ufbw"/><path class="du_-osbpd wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:hotel"} {...others} />);
}

export default Component;
