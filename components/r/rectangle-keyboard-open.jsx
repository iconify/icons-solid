import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/r5cd0_w7v.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="r5cd0_w7v"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:rectangle-keyboard-open"} {...others} />);
}

export default Component;
