import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/kfb3bd3ay.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="kfb3bd3ay"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:neo4j-logo"} {...others} />);
}

export default Component;
