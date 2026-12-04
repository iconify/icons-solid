import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bi8ekvb8x.css';

const viewBox = {"width":98.9,"height":144};
const content = `<path clip-rule="evenodd" class="bi8ekvb8x"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:typesafe-ai-light"} {...others} />);
}

export default Component;
