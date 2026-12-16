import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/g/gm5jg3b9k.css';
import '../../css/d/d8b7sfnun.css';
import '../../css/l/lj16r0b7x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="gm5jg3b9k wm-shadow"/><path class="d8b7sfnun wm-shadow"/><path class="lj16r0b7x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:rotate-3d"} {...others} />);
}

export default Component;
