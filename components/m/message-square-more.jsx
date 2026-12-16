import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9pes3pfz.css';
import '../../css/c/c0v-4jbzd.css';
import '../../css/v/vddimlb8s.css';
import '../../css/d/du-kpabud.css';
import '../../css/z/zc8oumigg.css';
import '../../css/c/c1ysetbgg.css';
import '../../css/w/wqxr__b3r.css';
import '../../css/d/dcannqbkg.css';
import '../../css/a/alg8mqbar.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="wm-shadow y9pes3pfz"/><path class="c0v-4jbzd wm-k"/><path class="vddimlb8s wm-k"/><path class="du-kpabud wm-k"/><path class="wm-k zc8oumigg"/><path class="c1ysetbgg wm-k"/><path class="wm-shine wqxr__b3r"/><path class="dcannqbkg wm-k"/><path class="alg8mqbar wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:message-square-more"} {...others} />);
}

export default Component;
