import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/s/sivfj3bof.css';
import '../../css/h/heste0hfq.css';
import '../../css/r/rxq35ob1r.css';
import '../../css/n/nxxpsub0e.css';
import '../../css/k/klzcy0ogc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="sivfj3bof"/><path class="heste0hfq wm-shine"/><path class="rxq35ob1r wm-k"/><path class="nxxpsub0e wm-s"/><path class="klzcy0ogc wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:music-off"} {...others} />);
}

export default Component;
