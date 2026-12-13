import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/yi4ax0b_n.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="primary yi4ax0b_n"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:stream-duotone"} {...others} />);
}

export default Component;
