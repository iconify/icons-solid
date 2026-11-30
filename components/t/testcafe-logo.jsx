import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cc4nddcvk.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="cc4nddcvk"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:testcafe-logo"} {...others} />);
}

export default Component;
