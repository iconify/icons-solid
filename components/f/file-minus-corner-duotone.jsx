import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/j2r549b4v.css';
import '../../css/h/hf_86nbhf.css';
import '../../css/b/boz1ay-3b.css';
import '../../css/l/l5k7mfbhy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="j2r549b4v"/><path class="hf_86nbhf"/><path class="boz1ay-3b"/><path class="l5k7mfbhy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:file-minus-corner-duotone"} {...others} />);
}

export default Component;
