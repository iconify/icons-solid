import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/l0-6u4bvu.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="l0-6u4bvu"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:semantic-release-logo"} {...others} />);
}

export default Component;
