import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/qgilszb9c.css';
import '../../css/y/y_a-d9e2p.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="qgilszb9c"/><path class="y_a-d9e2p"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:arrow-up-duo-solid"} {...others} />);
}

export default Component;
