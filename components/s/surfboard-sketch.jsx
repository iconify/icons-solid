import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/c/cc-hphb1z.css';
import '../../css/o/ocasc2bqq.css';
import '../../css/e/e34cknefd.css';
import '../../css/z/z29rnxqgv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="cc-hphb1z wm-k"/><path class="ocasc2bqq wm-a"/><path class="e34cknefd wm-k"/><path class="wm-a z29rnxqgv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:surfboard-sketch"} {...others} />);
}

export default Component;
