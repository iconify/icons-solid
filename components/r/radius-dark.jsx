import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/lo7u1y8ac.css';

const viewBox = {"width":560,"height":560};
const content = `<path clip-rule="evenodd" class="lo7u1y8ac"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:radius-dark"} {...others} />);
}

export default Component;
