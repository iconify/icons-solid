import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jw8ihgj7g.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="jw8ihgj7g primary"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:type-on-path-duotone"} {...others} />);
}

export default Component;
