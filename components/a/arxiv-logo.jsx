import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zx8afnj3q.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="zx8afnj3q"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:arxiv-logo"} {...others} />);
}

export default Component;
