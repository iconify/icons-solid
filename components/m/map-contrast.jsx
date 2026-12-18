import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/i9592jbbr.css';
import '../../css/g/ghks1plth.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="i9592jbbr"/><path class="ghks1plth"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:map-contrast"} {...others} />);
}

export default Component;
