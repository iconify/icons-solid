import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/j/jdsuk_j5t.css';
import '../../css/y/y8kvqfb9b.css';
import '../../css/j/jsje_sbux.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="jdsuk_j5t wm-a"/><path class="wm-k y8kvqfb9b"/><path class="jsje_sbux wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:ladybug-sketch"} {...others} />);
}

export default Component;
