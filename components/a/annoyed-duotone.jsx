import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n1xnc4fyw.css';
import '../../css/y/y2j-dk5mb.css';
import '../../css/s/so4_w3bvs.css';
import '../../css/h/hclo6jb2r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="n1xnc4fyw"/><path class="y2j-dk5mb"/><path class="so4_w3bvs"/><path class="hclo6jb2r"/><path class="n1xnc4fyw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:annoyed-duotone"} {...others} />);
}

export default Component;
