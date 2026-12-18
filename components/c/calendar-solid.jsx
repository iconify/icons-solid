import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/a2hvw8bww.css';
import '../../css/j/jf1b3u1-e.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="a2hvw8bww"/><path class="jf1b3u1-e"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:calendar-solid"} {...others} />);
}

export default Component;
