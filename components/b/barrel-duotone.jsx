import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nfzg0inqu.css';
import '../../css/p/pmmw8nlxl.css';
import '../../css/l/l12ppibss.css';
import '../../css/y/y38xerbjx.css';
import '../../css/i/i61265l2a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="nfzg0inqu"/><path class="pmmw8nlxl"/><path class="l12ppibss"/><path class="y38xerbjx"/><path class="i61265l2a"/><path class="nfzg0inqu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:barrel-duotone"} {...others} />);
}

export default Component;
