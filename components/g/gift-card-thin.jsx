import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/o18lb3_yo.css';

const viewBox = {"width":256,"height":256};
const content = `<path class="o18lb3_yo"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:gift-card-thin"} {...others} />);
}

export default Component;
