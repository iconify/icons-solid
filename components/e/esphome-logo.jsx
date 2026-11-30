import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/qwusw9dqt.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="qwusw9dqt"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:esphome-logo"} {...others} />);
}

export default Component;
