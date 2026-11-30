import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/g0y1fdd3b.css';
import '../../css/f/fbwoqnbig.css';
import '../../css/n/nmszdnbbz.css';
import '../../css/z/z8fss-bpf.css';
import '../../css/z/zdv-azbbz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="g0y1fdd3b"/><path class="fbwoqnbig"/><path class="nmszdnbbz"/><path class="z8fss-bpf"/><path class="zdv-azbbz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:grab"} {...others} />);
}

export default Component;
