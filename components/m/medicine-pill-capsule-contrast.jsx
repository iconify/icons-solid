import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/an8crhbox.css';
import '../../css/u/u0_w11f4a.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="an8crhbox"/><path class="u0_w11f4a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:medicine-pill-capsule-contrast"} {...others} />);
}

export default Component;
