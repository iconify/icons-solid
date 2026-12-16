import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/ajgdvbcwp.css';
import '../../css/s/stnfwhexn.css';
import '../../css/f/f1vpsbbll.css';
import '../../css/y/y0vvatb-r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ajgdvbcwp"/><path class="stnfwhexn wm-a"/><path class="f1vpsbbll"/><path class="wm-a y0vvatb-r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:forklift-duo"} {...others} />);
}

export default Component;
