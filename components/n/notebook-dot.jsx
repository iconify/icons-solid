import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/uxq7q7bhe.css';
import '../../css/g/gy_gtip8n.css';
import '../../css/s/sntnxqbdb.css';
import '../../css/e/e54bewscq.css';
import '../../css/u/u4etaw-ci.css';
import '../../css/c/cbft68b6c.css';
import '../../css/w/wsctirbvr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="uxq7q7bhe"/><path class="gy_gtip8n"/><path class="sntnxqbdb"/><path class="e54bewscq"/><path class="u4etaw-ci"/><path class="cbft68b6c"/><path class="wsctirbvr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:notebook-dot"} {...others} />);
}

export default Component;
