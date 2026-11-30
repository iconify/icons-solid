import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/aehrlhbbr.css';
import '../../css/u/u4etaw-ci.css';
import '../../css/g/gy_gtip8n.css';
import '../../css/s/sntnxqbdb.css';
import '../../css/e/e54bewscq.css';
import '../../css/m/mylw81f-g.css';
import '../../css/p/pimhdigij.css';
import '../../css/n/n372xiq3r.css';
import '../../css/w/wfg0vmbgy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="aehrlhbbr"/><path class="u4etaw-ci"/><path class="gy_gtip8n"/><path class="sntnxqbdb"/><path class="e54bewscq"/><path class="aehrlhbbr"/><path class="mylw81f-g"/><path class="pimhdigij"/><path class="n372xiq3r"/><path class="wfg0vmbgy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:notebook-tabs-duotone"} {...others} />);
}

export default Component;
