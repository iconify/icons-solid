import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/g1--v04yk.css';
import '../../css/h/h8c5cjbyi.css';
import '../../css/k/kmmd66rbx.css';
import '../../css/a/ax5s5hb4q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="g1--v04yk"/><path class="h8c5cjbyi"/><path class="kmmd66rbx"/><path class="ax5s5hb4q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:volume-off-filled"} {...others} />);
}

export default Component;
