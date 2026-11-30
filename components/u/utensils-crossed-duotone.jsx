import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/lg6hjhbim.css';
import '../../css/g/glh7h7bbr.css';
import '../../css/e/e5mbz7bst.css';
import '../../css/a/aai4cybhh.css';
import '../../css/q/q_amueb4c.css';
import '../../css/x/xla_on4cz.css';
import '../../css/c/cxo3dxbic.css';
import '../../css/s/s_o1vuatk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="lg6hjhbim"/><path class="glh7h7bbr"/><path class="e5mbz7bst"/><path class="aai4cybhh"/><path class="q_amueb4c"/><path class="xla_on4cz"/><path class="cxo3dxbic"/><path class="s_o1vuatk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:utensils-crossed-duotone"} {...others} />);
}

export default Component;
