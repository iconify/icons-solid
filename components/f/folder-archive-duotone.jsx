import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/h3x639bam.css';
import '../../css/o/ojh1t1bwj.css';
import '../../css/h/hx_sx9aal.css';
import '../../css/f/f8o68ybuf.css';
import '../../css/l/l8tifobns.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="h3x639bam"/><path class="ojh1t1bwj"/><path class="ojh1t1bwj"/><path class="hx_sx9aal"/><path class="f8o68ybuf"/><path class="l8tifobns"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:folder-archive-duotone"} {...others} />);
}

export default Component;
