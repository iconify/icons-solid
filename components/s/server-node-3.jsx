import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d1s5fbjum.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="d1s5fbjum"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:server-node-3"} {...others} />);
}

export default Component;
