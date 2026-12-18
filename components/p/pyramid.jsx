import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/k/k3i_ug0gn.css';
import '../../css/x/xw5ekgbyx.css';
import '../../css/k/kx15yq6yr.css';
import '../../css/d/dsgz-6lpd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="k3i_ug0gn"/><path class="xw5ekgbyx"/><path class="kx15yq6yr"/><path class="dsgz-6lpd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:pyramid"} {...others} />);
}

export default Component;
