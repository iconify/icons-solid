import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/r/r4kxpyg2m.css';
import '../../css/p/prenw4bid.css';
import '../../css/v/vdgrf1b3w.css';
import '../../css/r/r-su4acod.css';
import '../../css/o/ogrr8zblo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="r4kxpyg2m"/><path class="prenw4bid wm-k"/><path class="vdgrf1b3w wm-a"/><path class="r-su4acod wm-k"/><path class="ogrr8zblo wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:message-square-quote-sketch"} {...others} />);
}

export default Component;
