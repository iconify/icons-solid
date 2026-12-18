import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cfhur-byf.css';
import '../../css/n/nzduolbwk.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="cfhur-byf"/><path class="nzduolbwk"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:lock-close-contrast"} {...others} />);
}

export default Component;
