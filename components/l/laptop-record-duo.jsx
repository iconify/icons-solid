import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hzp4wacfn.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/j-zpqnb1o.css';
import '../../css/i/ih_gvhdaq.css';
import '../../css/i/i0k_qebez.css';
import '../../css/p/p5wrtcb1s.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="hzp4wacfn secondary"/><g class="dt0cm9dhy primary"><path class="j-zpqnb1o"/><path class="ih_gvhdaq"/><path class="i0k_qebez"/><path class="p5wrtcb1s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:laptop-record-duo"} {...others} />);
}

export default Component;
