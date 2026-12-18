import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nvsn3nb4y.css';
import '../../css/h/hxt03ebmo.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="nvsn3nb4y"/><path class="hxt03ebmo"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:notion-duo-stroke"} {...others} />);
}

export default Component;
