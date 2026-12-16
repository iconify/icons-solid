import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/t/t0e2pzb5n.css';
import '../../css/b/bzm21z5nk.css';
import '../../css/a/acmd680pi.css';
import '../../css/j/jrx9hib3v.css';
import '../../css/z/z6nwo8_jm.css';
import '../../css/r/rghz0jxrc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="t0e2pzb5n wm-shadow"/><path class="bzm21z5nk wm-shadow"/><path class="acmd680pi"/><path class="jrx9hib3v"/><path class="z6nwo8_jm"/><path class="rghz0jxrc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:snow-globe"} {...others} />);
}

export default Component;
