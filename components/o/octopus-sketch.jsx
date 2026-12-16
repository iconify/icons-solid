import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/p/pr0fyac6m.css';
import '../../css/r/rkfa1ab0h.css';
import '../../css/z/zkmnjkb3s.css';
import '../../css/t/tr_7rbcdz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="pr0fyac6m"/><path class="rkfa1ab0h wm-a"/><path class="wm-k zkmnjkb3s"/><path class="tr_7rbcdz wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:octopus-sketch"} {...others} />);
}

export default Component;
