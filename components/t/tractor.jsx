import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/o/ovxmokeql.css';
import '../../css/k/kt-t-h07z.css';
import '../../css/c/ctv00cr4b.css';
import '../../css/t/t9ider3im.css';
import '../../css/y/yldtdp5fx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="ovxmokeql wm-shadow"/><path class="kt-t-h07z"/><path class="ctv00cr4b"/><path class="t9ider3im"/><path class="yldtdp5fx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:tractor"} {...others} />);
}

export default Component;
