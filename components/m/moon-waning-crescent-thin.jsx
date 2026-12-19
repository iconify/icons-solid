import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/ebtbvx_nf.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ebtbvx_nf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:moon-waning-crescent-thin"} {...others} />);
}

export default Component;
