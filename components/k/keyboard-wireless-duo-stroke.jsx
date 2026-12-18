import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/pblb92rhk.css';
import '../../css/u/ubqsawvge.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="pblb92rhk"/><path class="ubqsawvge"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:keyboard-wireless-duo-stroke"} {...others} />);
}

export default Component;
