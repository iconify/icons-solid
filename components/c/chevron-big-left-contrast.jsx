import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/aty5_keqt.css';
import '../../css/u/u7h1-leds.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="aty5_keqt"/><path class="u7h1-leds"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:chevron-big-left-contrast"} {...others} />);
}

export default Component;
