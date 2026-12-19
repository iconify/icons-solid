import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wl3d7lbqg.css';
import '../../css/h/hk_6hf97b.css';
import '../../css/s/sph0aplqh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="wl3d7lbqg"/><path class="hk_6hf97b"/><path class="sph0aplqh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:brush-bulk"} {...others} />);
}

export default Component;
