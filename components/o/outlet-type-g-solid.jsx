import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dq6vrsc3l.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="dq6vrsc3l"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:outlet-type-g-solid"} {...others} />);
}

export default Component;
