import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/z3fp2aciv.css';
import '../../css/o/onit-jbwd.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="z3fp2aciv"/><path class="onit-jbwd"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:calendar-filled-duo-stroke"} {...others} />);
}

export default Component;
