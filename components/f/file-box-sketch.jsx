import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/j/jolsm6b2v.css';
import '../../css/t/ttr577bep.css';
import '../../css/l/lmxf25qvi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="jolsm6b2v wm-a"/><path class="ttr577bep wm-k"/><path class="lmxf25qvi wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:file-box-sketch"} {...others} />);
}

export default Component;
