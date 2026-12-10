import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gvo4enbgh.css';

const viewBox = {"width":256,"height":256};
const content = `<path class="gvo4enbgh"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:coffee-cup-takeaway-thin"} {...others} />);
}

export default Component;
