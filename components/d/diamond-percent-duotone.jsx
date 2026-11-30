import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/t90sabc9r.css';
import '../../css/a/a_3i_qpow.css';
import '../../css/y/yw01_kqik.css';
import '../../css/g/gijwhjpym.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="t90sabc9r"/><path class="t90sabc9r"/><path class="a_3i_qpow"/><path class="yw01_kqik"/><path class="gijwhjpym"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:diamond-percent-duotone"} {...others} />);
}

export default Component;
