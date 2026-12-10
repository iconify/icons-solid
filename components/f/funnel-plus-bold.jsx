import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/mc5oh6egm.css';

const viewBox = {"width":256,"height":256};
const content = `<path class="mc5oh6egm"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:funnel-plus-bold"} {...others} />);
}

export default Component;
