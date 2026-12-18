import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/usf8rvbcr.css';
import '../../css/t/tmgntrbby.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="usf8rvbcr"/><path class="tmgntrbby"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:tv-contrast"} {...others} />);
}

export default Component;
