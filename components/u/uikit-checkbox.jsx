import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/aae2e63iz.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="aae2e63iz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:uikit-checkbox"} {...others} />);
}

export default Component;
