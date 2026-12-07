import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/c6uqglbdq.css';

const viewBox = {"width":15,"height":15};
const content = `<path class="c6uqglbdq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pinhead:paintbrush-with-line"} {...others} />);
}

export default Component;
