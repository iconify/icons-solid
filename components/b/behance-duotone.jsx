import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/pdvc7db2n.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="pdvc7db2n primary"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:behance-duotone"} {...others} />);
}

export default Component;
