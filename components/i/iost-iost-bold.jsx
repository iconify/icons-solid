import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/p8ejlc39z.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="p8ejlc39z"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:iost-iost-bold"} {...others} />);
}

export default Component;
