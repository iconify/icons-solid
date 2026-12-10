import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/lwiun7n-m.css';

const viewBox = {"width":256,"height":256};
const content = `<path class="lwiun7n-m"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:file-pencil-bold"} {...others} />);
}

export default Component;
