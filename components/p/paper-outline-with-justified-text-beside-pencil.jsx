import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/wt6p-jcez.css';

const viewBox = {"width":15,"height":15};
const content = `<path class="wt6p-jcez"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pinhead:paper-outline-with-justified-text-beside-pencil"} {...others} />);
}

export default Component;
