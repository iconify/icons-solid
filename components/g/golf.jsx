import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/c/c55_vx1uo.css';
import '../../css/w/w5k0wpbyq.css';
import '../../css/c/c6mbepyja.css';
import '../../css/p/pgpowbb0d.css';
import '../../css/i/ip0euxbiv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="c55_vx1uo wm-shadow"/><path class="w5k0wpbyq wm-shadow"/><path class="c6mbepyja"/><path class="pgpowbb0d"/><path class="ip0euxbiv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:golf"} {...others} />);
}

export default Component;
