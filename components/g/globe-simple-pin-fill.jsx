import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/wky-wlb5k.css';

const viewBox = {"width":256,"height":256};
const content = `<path class="wky-wlb5k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:globe-simple-pin-fill"} {...others} />);
}

export default Component;
