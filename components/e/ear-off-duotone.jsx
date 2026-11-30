import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/m-94gpuqv.css';
import '../../css/p/pamty9byb.css';
import '../../css/t/trsgbbb3u.css';
import '../../css/c/c6zc9-udu.css';
import '../../css/v/vdcorfb6s.css';
import '../../css/h/h5aasnoaq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="m-94gpuqv"/><path class="pamty9byb"/><path class="trsgbbb3u"/><path class="c6zc9-udu"/><path class="vdcorfb6s"/><path class="h5aasnoaq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:ear-off-duotone"} {...others} />);
}

export default Component;
