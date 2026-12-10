import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bt8n9n0-x.css';

const viewBox = {"width":256,"height":256};
const content = `<path class="bt8n9n0-x"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:trumpet"} {...others} />);
}

export default Component;
