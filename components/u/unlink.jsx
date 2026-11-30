import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/daaiju13r.css';
import '../../css/c/cmm6rz-bf.css';
import '../../css/l/lxjuf50jb.css';
import '../../css/y/yslmvtbrz.css';
import '../../css/o/ox5q-ubph.css';
import '../../css/y/yizkveeow.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="daaiju13r"/><path class="cmm6rz-bf"/><path class="lxjuf50jb"/><path class="yslmvtbrz"/><path class="ox5q-ubph"/><path class="yizkveeow"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:unlink"} {...others} />);
}

export default Component;
