import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/silqhpb5v.css';
import '../../css/t/t5n7a8b0j.css';
import '../../css/j/jg_mlt0xm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="silqhpb5v"/><path class="t5n7a8b0j"/><path class="jg_mlt0xm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:hiking-stick"} {...others} />);
}

export default Component;
