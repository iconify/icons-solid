import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vsqv0jopo.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="vsqv0jopo"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:hotjar-logo"} {...others} />);
}

export default Component;
