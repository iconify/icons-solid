import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/d/dyt14buvg.css';
import '../../css/z/zg2e1xbxo.css';
import '../../css/c/cstsd9agb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="dyt14buvg"/><path class="zg2e1xbxo"/><path class="cstsd9agb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:carrot-duotone"} {...others} />);
}

export default Component;
