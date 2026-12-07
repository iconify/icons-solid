import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/ty5u2eb3g.css';

const viewBox = {"width":15,"height":15};
const content = `<path class="ty5u2eb3g"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pinhead:dogeared-paper-outline"} {...others} />);
}

export default Component;
