import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/ndwl2gjjc.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="ndwl2gjjc"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:silentsuite-light"} {...others} />);
}

export default Component;
