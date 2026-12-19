import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xvosir0lj.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="xvosir0lj"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:send-sqaure-2-bold"} {...others} />);
}

export default Component;
