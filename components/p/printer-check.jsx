import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/luu95xbeo.css';
import '../../css/p/phqsvfboo.css';
import '../../css/u/u2furs4uv.css';
import '../../css/s/sshrpbc5w.css';
import '../../css/a/andqbacbp.css';
import '../../css/p/pg5zqcbfw.css';
import '../../css/x/xc5jx5b3f.css';
import '../../css/u/ulsso4e1x.css';
import '../../css/n/nenbxdbjy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="luu95xbeo wm-k"/><path class="phqsvfboo wm-a"/><path class="u2furs4uv wm-s"/><path class="sshrpbc5w wm-deco"/><path class="andqbacbp wm-k"/><path class="pg5zqcbfw wm-k"/><path class="wm-a xc5jx5b3f"/><path class="ulsso4e1x wm-s"/><path class="nenbxdbjy wm-shadow"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-valentine:printer-check"} {...others} />);
}

export default Component;
