import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/w3221gb-s.css';
import '../../css/l/lgpjybcmx.css';
import '../../css/k/kpnxkmbmy.css';
import '../../css/g/g4t0e3bjr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="w3221gb-s"/><path class="lgpjybcmx"/><path class="kpnxkmbmy"/><path class="g4t0e3bjr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:russian-ruble-duotone"} {...others} />);
}

export default Component;
