import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/foa0r2era.css';
import '../../css/o/okhlhu4gt.css';
import '../../css/u/u0vowkb7c.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="foa0r2era wm-k"/><path class="okhlhu4gt wm-s"/><path class="u0vowkb7c wm-s"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:roller-coaster"} {...others} />);
}

export default Component;
