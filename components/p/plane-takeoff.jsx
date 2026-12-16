import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/oemgx0y9e.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="oemgx0y9e"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"hugeicons:plane-takeoff"} {...others} />);
}

export default Component;
