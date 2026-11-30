import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/chnh4o6vx.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="chnh4o6vx"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"esoteric:aspect-trine"} {...others} />);
}

export default Component;
