import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nyo7zp0ga.css';
import '../../css/v/v50bmacje.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="nyo7zp0ga"/><path class="v50bmacje"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:package-01-contrast"} {...others} />);
}

export default Component;
