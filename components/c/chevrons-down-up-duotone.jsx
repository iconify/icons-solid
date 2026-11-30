import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/drsri5bvd.css';
import '../../css/l/lram14bbl.css';
import '../../css/m/mii8a7b_n.css';
import '../../css/d/dli33qqtj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="drsri5bvd"/><path class="lram14bbl"/><path class="mii8a7b_n"/><path class="dli33qqtj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:chevrons-down-up-duotone"} {...others} />);
}

export default Component;
