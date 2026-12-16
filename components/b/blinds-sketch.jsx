import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/m/m29naxr8k.css';
import '../../css/u/umlmvc14u.css';
import '../../css/n/nljdzrb2k.css';
import '../../css/b/b9shslc2h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="m29naxr8k wm-k"/><path class="umlmvc14u wm-a"/><path class="nljdzrb2k wm-k"/><path class="b9shslc2h wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:blinds-sketch"} {...others} />);
}

export default Component;
