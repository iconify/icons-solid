import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/onqgnibrn.css';
import '../../css/h/hopqewu6j.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="onqgnibrn"/><path class="hopqewu6j"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:instagram-duo-stroke"} {...others} />);
}

export default Component;
