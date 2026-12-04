import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/uuq0kr04v.css';

const viewBox = {"width":807,"height":818};
const content = `<path class="uuq0kr04v"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:curio-dark"} {...others} />);
}

export default Component;
