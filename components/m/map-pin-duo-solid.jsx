import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y7q_j3b9i.css';
import '../../css/g/g96cvn6eq.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="y7q_j3b9i"/><path class="g96cvn6eq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:map-pin-duo-solid"} {...others} />);
}

export default Component;
