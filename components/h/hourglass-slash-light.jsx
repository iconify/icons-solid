import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s35n0tb9q.css';

const viewBox = {"width":256,"height":256};
const content = `<path class="s35n0tb9q"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:hourglass-slash-light"} {...others} />);
}

export default Component;
