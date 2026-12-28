import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y3ebahe-b.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="y3ebahe-b"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:grid-3x3-off"} {...others} />);
}

export default Component;
