import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/ypjlfpb_i.css';
import '../../css/j/j7mfnnnnm.css';
import '../../css/e/ek03vpbeu.css';
import '../../css/i/i-h8yd8ch.css';
import '../../css/s/s6qmvbbfd.css';
import '../../css/u/uvc4kxm8u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="wm-k ypjlfpb_i"/><path class="j7mfnnnnm wm-k"/><path class="ek03vpbeu wm-k"/><path class="i-h8yd8ch wm-a"/><path class="s6qmvbbfd wm-a"/><path class="uvc4kxm8u wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-anime:a-arrow-down"} {...others} />);
}

export default Component;
