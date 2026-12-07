import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/shyr5wb-r.css';

const viewBox = {"width":15,"height":15};
const content = `<path class="shyr5wb-r"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pinhead:paper-with-justified-text"} {...others} />);
}

export default Component;
