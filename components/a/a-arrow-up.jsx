import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/c/cygf_7btp.css';
import '../../css/o/owcm5qr8b.css';
import '../../css/v/vf4v90byg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="cygf_7btp wm-k"/><path class="owcm5qr8b wm-a"/><path class="vf4v90byg wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:a-arrow-up"} {...others} />);
}

export default Component;
