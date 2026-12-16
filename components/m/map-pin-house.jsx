import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/z/zp0ng9pts.css';
import '../../css/j/j2hilo-fm.css';
import '../../css/s/s5mhiutxe.css';
import '../../css/g/gj-ozbbsk.css';
import '../../css/f/ff3iz8bae.css';
import '../../css/o/odb4jcbcd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="wm-shadow zp0ng9pts"/><path class="j2hilo-fm"/><path class="s5mhiutxe"/><path class="gj-ozbbsk"/><path class="ff3iz8bae wm-shine"/><path class="odb4jcbcd wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:map-pin-house"} {...others} />);
}

export default Component;
