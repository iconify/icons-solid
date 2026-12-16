import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/n/nt4-wgbgi.css';
import '../../css/t/tne6zbc7e.css';
import '../../css/t/t2slruiyn.css';
import '../../css/i/i-3uanbqf.css';
import '../../css/d/dtxzbbn2i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="nt4-wgbgi wm-shadow"/><path class="tne6zbc7e"/><path class="t2slruiyn"/><path class="i-3uanbqf"/><path class="dtxzbbn2i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:mic-2"} {...others} />);
}

export default Component;
