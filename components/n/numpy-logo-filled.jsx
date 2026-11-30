import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/my32et4ii.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="my32et4ii"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:numpy-logo-filled"} {...others} />);
}

export default Component;
