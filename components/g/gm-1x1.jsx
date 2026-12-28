import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/i4xydol5b.css';
import '../../css/f/f8yvg6fch.css';
import '../../css/e/ey32259em.css';
import '../../css/s/sfjlghrcn.css';
import '../../css/u/u6_0tpbxv.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="i4xydol5b"/><path class="f8yvg6fch"/><path class="ey32259em"/><path class="sfjlghrcn"/><path class="u6_0tpbxv"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:gm-1x1"} {...others} />);
}

export default Component;
