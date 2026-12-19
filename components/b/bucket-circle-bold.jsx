import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/w-26bczzi.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="w-26bczzi"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bucket-circle-bold"} {...others} />);
}

export default Component;
