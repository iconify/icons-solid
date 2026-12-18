import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jc1kjybto.css';
import '../../css/v/vqu0-9v9s.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="jc1kjybto"/><path class="vqu0-9v9s"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:award-medal-duo-stroke"} {...others} />);
}

export default Component;
