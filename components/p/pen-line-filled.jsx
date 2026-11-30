import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rq0jioj_b.css';
import '../../css/f/f-c1j0pgo.css';
import '../../css/l/lsa8nwb0b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="rq0jioj_b"/><path class="f-c1j0pgo"/><path class="lsa8nwb0b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:pen-line-filled"} {...others} />);
}

export default Component;
