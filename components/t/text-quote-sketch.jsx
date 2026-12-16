import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/u/u1_-ldbdq.css';
import '../../css/b/bk9162k4n.css';
import '../../css/b/bcrsdsb1g.css';
import '../../css/f/f57204byg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="u1_-ldbdq wm-k"/><path class="bk9162k4n wm-a"/><path class="bcrsdsb1g wm-k"/><path class="f57204byg wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:text-quote-sketch"} {...others} />);
}

export default Component;
