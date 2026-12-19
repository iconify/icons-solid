import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/w3_gw7b_r.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="w3_gw7b_r"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:decimal-decrease-solid"} {...others} />);
}

export default Component;
