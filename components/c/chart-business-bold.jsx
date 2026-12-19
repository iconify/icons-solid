import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/ni3bv5bwz.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ni3bv5bwz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:chart-business-bold"} {...others} />);
}

export default Component;
