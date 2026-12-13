import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y805ns95q.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="primary y805ns95q"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:react-duotone"} {...others} />);
}

export default Component;
