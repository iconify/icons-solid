import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rkphr784r.css';
import '../../css/p/prd4y7vdr.css';
import '../../css/l/lbz2yq5no.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="rkphr784r"/><path class="prd4y7vdr"/><path class="lbz2yq5no"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:arrow-big-right-dash-filled"} {...others} />);
}

export default Component;
