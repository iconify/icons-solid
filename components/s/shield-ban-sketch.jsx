import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/j/jx5jg4b3l.css';
import '../../css/q/q3wk2ubrw.css';
import '../../css/a/au4rkab0t.css';
import '../../css/n/nl01ywhlp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="jx5jg4b3l"/><path class="q3wk2ubrw wm-k"/><path class="au4rkab0t wm-k"/><path class="nl01ywhlp wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:shield-ban-sketch"} {...others} />);
}

export default Component;
