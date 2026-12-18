import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sjzkb6bmb.css';
import '../../css/p/pvamp1boo.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="sjzkb6bmb"/><path class="pvamp1boo"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:troubleshoot-contrast"} {...others} />);
}

export default Component;
