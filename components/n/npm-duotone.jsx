import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bewfk3b5c.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="bewfk3b5c primary"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:npm-duotone"} {...others} />);
}

export default Component;
