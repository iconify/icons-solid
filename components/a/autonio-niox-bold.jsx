import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/fej0p0m9o.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="fej0p0m9o"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:autonio-niox-bold"} {...others} />);
}

export default Component;
