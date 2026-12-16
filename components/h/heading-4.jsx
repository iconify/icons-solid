import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/n/na1xg8ydw.css';
import '../../css/c/c0oq4ac1p.css';
import '../../css/x/x4f9ujbmm.css';
import '../../css/v/v3bzhxbbh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="na1xg8ydw wm-k"/><path class="c0oq4ac1p wm-a"/><path class="wm-s x4f9ujbmm"/><path class="v3bzhxbbh wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:heading-4"} {...others} />);
}

export default Component;
