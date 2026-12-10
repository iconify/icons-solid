import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/lib9c8mtf.css';

const viewBox = {"width":256,"height":256};
const content = `<path class="lib9c8mtf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:guitar-electric-fill"} {...others} />);
}

export default Component;
