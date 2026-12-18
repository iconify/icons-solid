import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tpjm9acot.css';
import '../../css/s/spr_gcxhn.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="tpjm9acot"/><path class="spr_gcxhn"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:calendar-filled-contrast"} {...others} />);
}

export default Component;
