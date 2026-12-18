import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/twtsrwa9x.css';
import '../../css/y/yw9o8msxl.css';
import '../../css/z/z4g-_4bbr.css';
import '../../css/r/rkmagf4fq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="twtsrwa9x"/><path class="yw9o8msxl"/><path class="z4g-_4bbr"/><path class="rkmagf4fq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:lock-keyhole-open"} {...others} />);
}

export default Component;
