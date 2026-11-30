import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/ogu3y7a1k.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ogu3y7a1k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:langgraph-logo-filled"} {...others} />);
}

export default Component;
