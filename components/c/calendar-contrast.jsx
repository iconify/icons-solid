import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tpjm9acot.css';
import '../../css/m/mjfj2z-lt.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="tpjm9acot"/><path class="mjfj2z-lt"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:calendar-contrast"} {...others} />);
}

export default Component;
