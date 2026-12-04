import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/mbpn7wbhx.css';

const viewBox = {"width":830.07,"height":530.62};
const content = `<path class="mbpn7wbhx"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:fromkai-light"} {...others} />);
}

export default Component;
