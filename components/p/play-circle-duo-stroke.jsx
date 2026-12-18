import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/i2x13e2kj.css';
import '../../css/k/km0vy2g4z.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="i2x13e2kj"/><path class="km0vy2g4z"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:play-circle-duo-stroke"} {...others} />);
}

export default Component;
