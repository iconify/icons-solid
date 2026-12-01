import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xjfy4mbxp.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="xjfy4mbxp"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:drawbar-trailer-solid"} {...others} />);
}

export default Component;
