import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ifjlh73xl.css';
import '../../css/f/f2_f73b0x.css';
import '../../css/l/labt_7zmo.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="ifjlh73xl"/><path class="f2_f73b0x"/><path class="labt_7zmo"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:svg-wordmark"} {...others} />);
}

export default Component;
