import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jc68_5vxo.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="jc68_5vxo"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:arch-linux-solid"} {...others} />);
}

export default Component;
