import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/qpfao7bwx.css';

const viewBox = {"width":256,"height":256};
const content = `<path class="qpfao7bwx"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:arrows-clockwise-slash-fill"} {...others} />);
}

export default Component;
