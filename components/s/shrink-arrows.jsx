import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/k1dg93_pu.css';
import '../../css/e/ezmm425jt.css';
import '../../css/s/sie-zsbta.css';
import '../../css/m/m8z7zkbik.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="k1dg93_pu"/><path class="ezmm425jt"/><path class="sie-zsbta"/><path class="m8z7zkbik"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:shrink-arrows"} {...others} />);
}

export default Component;
