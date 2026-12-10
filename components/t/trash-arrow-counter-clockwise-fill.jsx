import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/x_v43ebit.css';

const viewBox = {"width":256,"height":256};
const content = `<path class="x_v43ebit"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:trash-arrow-counter-clockwise-fill"} {...others} />);
}

export default Component;
