import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/msjeq2b4o.css';
import '../../css/l/l8zy4_b_y.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="msjeq2b4o"/><path class="l8zy4_b_y"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:first-aid-duo-solid"} {...others} />);
}

export default Component;
