import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/afw2i__ol.css';

const viewBox = {"width":15,"height":15};
const content = `<path class="afw2i__ol"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pinhead:unicycle-and-tag"} {...others} />);
}

export default Component;
