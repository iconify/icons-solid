import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/k-3ng_syv.css';
import '../../css/v/v0y09obth.css';
import '../../css/y/y8m2fyrdd.css';
import '../../css/y/y7llbzlwt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="k-3ng_syv"/><path class="v0y09obth"/><path class="y8m2fyrdd"/><path class="y7llbzlwt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:cloud-alert-duotone"} {...others} />);
}

export default Component;
