import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/f/fbc8kwbwg.css';
import '../../css/y/yphsbabmx.css';
import '../../css/q/q7kxv62ha.css';
import '../../css/y/y1rawvw5e.css';
import '../../css/z/zif4qpbus.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="fbc8kwbwg"/><path class="wm-shine yphsbabmx"/><path class="q7kxv62ha wm-k"/><path class="wm-a y1rawvw5e"/><path class="wm-deco zif4qpbus"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:scroll-text"} {...others} />);
}

export default Component;
