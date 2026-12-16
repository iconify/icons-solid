import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/g/g83yo2b0c.css';
import '../../css/b/booto4sad.css';
import '../../css/w/wnrlb0btw.css';
import '../../css/n/nw6034bpr.css';
import '../../css/v/v3bzhxbbh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="g83yo2b0c"/><path class="booto4sad wm-shine"/><path class="wm-k wnrlb0btw"/><path class="nw6034bpr wm-a"/><path class="v3bzhxbbh wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:chart-radar"} {...others} />);
}

export default Component;
