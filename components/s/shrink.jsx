import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/p4jt1wg-d.css';
import '../../css/c/c7x0_ybjo.css';
import '../../css/t/tox2dm_cq.css';
import '../../css/g/g3ylfibfe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="p4jt1wg-d"/><path class="c7x0_ybjo"/><path class="tox2dm_cq"/><path class="g3ylfibfe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:shrink"} {...others} />);
}

export default Component;
