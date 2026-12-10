import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/ov9_b9xmz.css';

const viewBox = {"width":256,"height":256};
const content = `<path class="ov9_b9xmz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:tambourine-fill"} {...others} />);
}

export default Component;
