import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/pzsvnxq4s.css';

const viewBox = {"width":399.76,"height":99.15};
const content = `<path class="pzsvnxq4s"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:allianz"} {...others} />);
}

export default Component;
