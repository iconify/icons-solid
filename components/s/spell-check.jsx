import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/b/b8sczqbkh.css';
import '../../css/r/r11jumj2p.css';
import '../../css/r/ruokm111t.css';
import '../../css/v/vir2iib6z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="b8sczqbkh wm-k"/><path class="r11jumj2p wm-a"/><path class="ruokm111t wm-s"/><path class="vir2iib6z wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:spell-check"} {...others} />);
}

export default Component;
