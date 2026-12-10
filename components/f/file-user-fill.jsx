import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hz0t2ac3j.css';

const viewBox = {"width":256,"height":256};
const content = `<path class="hz0t2ac3j"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:file-user-fill"} {...others} />);
}

export default Component;
