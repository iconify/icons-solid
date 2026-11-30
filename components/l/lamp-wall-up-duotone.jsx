import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/d/d1y75dwxr.css';
import '../../css/w/w6dnm53_w.css';
import '../../css/h/hw_cz1bmb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="d1y75dwxr"/><path class="w6dnm53_w"/><path class="hw_cz1bmb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:lamp-wall-up-duotone"} {...others} />);
}

export default Component;
