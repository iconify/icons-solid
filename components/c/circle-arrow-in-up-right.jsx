import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/mtl1diwsi.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="mtl1diwsi"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:circle-arrow-in-up-right"} {...others} />);
}

export default Component;
