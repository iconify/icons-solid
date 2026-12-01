import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wzni0_b3v.css';
import '../../css/o/o85snv03z.css';
import '../../css/t/tuyos5bni.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="wzni0_b3v"/><path class="o85snv03z"/><path class="tuyos5bni"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:e-passport-filled"} {...others} />);
}

export default Component;
