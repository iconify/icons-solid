import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/z-4-l_agz.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="z-4-l_agz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:hexagon-rotate-image"} {...others} />);
}

export default Component;
