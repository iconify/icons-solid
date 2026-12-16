import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/a/as33p369p.css';
import '../../css/i/ii5tkpb4a.css';
import '../../css/y/yrp7xbbab.css';
import '../../css/a/ant779bbo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="as33p369p"/><path class="ii5tkpb4a wm-k"/><path class="wm-k yrp7xbbab"/><path class="ant779bbo wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:map-pinned-sketch"} {...others} />);
}

export default Component;
