import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jle-wtkms.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="jle-wtkms"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:smartphone-screen-rotate"} {...others} />);
}

export default Component;
