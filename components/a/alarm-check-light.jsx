import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/x5fwutb3e.css';

const viewBox = {"width":256,"height":256};
const content = `<path class="x5fwutb3e"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:alarm-check-light"} {...others} />);
}

export default Component;
