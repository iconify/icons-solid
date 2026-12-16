import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gk6m5nmgf.css';

const viewBox = {"width":15,"height":15};
const content = `<path class="gk6m5nmgf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pinhead:sad-face-in-circle-outline"} {...others} />);
}

export default Component;
