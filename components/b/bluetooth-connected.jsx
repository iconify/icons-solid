import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/c/cb2i62bdb.css';
import '../../css/y/yi5wrw43p.css';
import '../../css/z/zipn8_sob.css';
import '../../css/a/asm9gssit.css';
import '../../css/q/q6rnyyb3a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="cb2i62bdb wm-shadow"/><path class="wm-shadow yi5wrw43p"/><path class="zipn8_sob"/><path class="asm9gssit"/><path class="q6rnyyb3a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:bluetooth-connected"} {...others} />);
}

export default Component;
