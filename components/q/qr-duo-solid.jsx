import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hd0_744sd.css';
import '../../css/m/m_s39muur.css';
import '../../css/a/ahwo1xb3s.css';
import '../../css/p/ps57dz17l.css';
import '../../css/l/l-gyv1b7w.css';
import '../../css/u/u4ygykb1z.css';
import '../../css/t/tb0jkgb8q.css';
import '../../css/s/skh5vwbjl.css';
import '../../css/l/lklrbacji.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="hd0_744sd"/><path class="m_s39muur"/><path class="ahwo1xb3s"/><path class="ps57dz17l"/><path class="l-gyv1b7w"/><path class="u4ygykb1z"/><path class="tb0jkgb8q"/><path class="skh5vwbjl"/><path class="lklrbacji"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:qr-duo-solid"} {...others} />);
}

export default Component;
