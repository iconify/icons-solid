import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vj2xl7b8k.css';

const viewBox = {"width":256,"height":256};
const content = `<path class="vj2xl7b8k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:money-bag-bold"} {...others} />);
}

export default Component;
