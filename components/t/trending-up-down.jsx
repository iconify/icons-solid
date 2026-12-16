import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/pw71b9bmn.css';
import '../../css/t/tpg4jfbzn.css';
import '../../css/i/i0ofpmbgn.css';
import '../../css/f/fcniyibpk.css';
import '../../css/i/ir1ctdb-b.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="pw71b9bmn wm-shadow"/><path class="tpg4jfbzn wm-k"/><path class="i0ofpmbgn wm-k"/><path class="fcniyibpk wm-a"/><path class="ir1ctdb-b wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:trending-up-down"} {...others} />);
}

export default Component;
