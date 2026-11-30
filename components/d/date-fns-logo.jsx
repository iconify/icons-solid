import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hwi-7m8_l.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="hwi-7m8_l"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:date-fns-logo"} {...others} />);
}

export default Component;
