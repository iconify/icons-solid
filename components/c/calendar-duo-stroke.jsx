import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/z3fp2aciv.css';
import '../../css/e/e7ksoccgz.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="z3fp2aciv"/><path class="e7ksoccgz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:calendar-duo-stroke"} {...others} />);
}

export default Component;
