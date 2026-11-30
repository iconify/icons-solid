import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/x/xwgy6eh1b.css';
import '../../css/f/fs5-e358o.css';
import '../../css/f/f9ejrnbwd.css';
import '../../css/v/vajax-0mf.css';
import '../../css/g/gujq6cb7t.css';
import '../../css/f/fpv7y5b4w.css';
import '../../css/p/ppmqmbbpb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="xwgy6eh1b"/><path class="fs5-e358o"/><path class="f9ejrnbwd"/><path class="vajax-0mf"/><path class="gujq6cb7t"/><path class="fpv7y5b4w"/><path class="ppmqmbbpb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:chart-network-duotone"} {...others} />);
}

export default Component;
