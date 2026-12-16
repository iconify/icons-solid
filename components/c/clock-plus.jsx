import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/e/ex9zdjbxi.css';
import '../../css/n/np4d0ebdv.css';
import '../../css/t/ttreygbsg.css';
import '../../css/b/bmo_ffbmt.css';
import '../../css/c/c3wgojkty.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="ex9zdjbxi"/><path class="np4d0ebdv wm-shine"/><path class="ttreygbsg wm-k"/><path class="bmo_ffbmt wm-a"/><path class="c3wgojkty wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:clock-plus"} {...others} />);
}

export default Component;
