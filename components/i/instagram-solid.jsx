import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ime0s6ukw.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="ime0s6ukw"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:instagram-solid"} {...others} />);
}

export default Component;
