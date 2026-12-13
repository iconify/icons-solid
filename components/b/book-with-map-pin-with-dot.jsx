import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/x-m6p4lrl.css';

const viewBox = {"width":15,"height":15};
const content = `<path class="x-m6p4lrl"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pinhead:book-with-map-pin-with-dot"} {...others} />);
}

export default Component;
