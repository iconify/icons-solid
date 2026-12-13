import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/ydt-ugs4f.css';

const viewBox = {"width":199,"height":53};
const content = `<path clip-rule="evenodd" class="ydt-ugs4f"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:catia"} {...others} />);
}

export default Component;
