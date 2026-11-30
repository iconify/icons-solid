import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ivk4p7bwa.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ivk4p7bwa"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:airbrake-logo"} {...others} />);
}

export default Component;
