import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/uh7ad5vuw.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="uh7ad5vuw"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:sqlite-logo-filled"} {...others} />);
}

export default Component;
