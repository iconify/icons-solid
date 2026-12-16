import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/q/qvvegsb7u.css';
import '../../css/e/erlcazbwp.css';
import '../../css/p/pg42j3b3c.css';
import '../../css/l/l46-o1bsu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="qvvegsb7u"/><path class="erlcazbwp wm-k"/><path class="pg42j3b3c wm-k"/><path class="l46-o1bsu wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:hot-dog-sketch"} {...others} />);
}

export default Component;
