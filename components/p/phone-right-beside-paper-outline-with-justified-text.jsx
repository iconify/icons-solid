import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/w6-o_eqpi.css';

const viewBox = {"width":15,"height":15};
const content = `<path class="w6-o_eqpi"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pinhead:phone-right-beside-paper-outline-with-justified-text"} {...others} />);
}

export default Component;
