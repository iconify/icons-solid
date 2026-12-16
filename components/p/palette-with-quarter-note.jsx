import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/e6cfsh4cn.css';

const viewBox = {"width":15,"height":15};
const content = `<path class="e6cfsh4cn"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pinhead:palette-with-quarter-note"} {...others} />);
}

export default Component;
