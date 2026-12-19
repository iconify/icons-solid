import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j28_z4rit.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="j28_z4rit"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:corner-fat-left-down"} {...others} />);
}

export default Component;
