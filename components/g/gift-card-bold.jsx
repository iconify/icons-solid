import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/g8_id1fgn.css';

const viewBox = {"width":256,"height":256};
const content = `<path class="g8_id1fgn"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:gift-card-bold"} {...others} />);
}

export default Component;
