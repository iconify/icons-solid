import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/me1peb59o.css';

const viewBox = {"width":218.002,"height":49.993};
const content = `<path class="me1peb59o"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:electrolux"} {...others} />);
}

export default Component;
