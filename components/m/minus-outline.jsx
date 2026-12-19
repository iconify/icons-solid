import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/lnz8hfawb.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="lnz8hfawb"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:minus-outline"} {...others} />);
}

export default Component;
