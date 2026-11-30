import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xd1n2u3yu.css';

const viewBox = {"width":15,"height":15};
const content = `<path class="xd1n2u3yu"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pinhead:tall-eaved-gabled-building-with-door-and-scalene-triangle-outline"} {...others} />);
}

export default Component;
