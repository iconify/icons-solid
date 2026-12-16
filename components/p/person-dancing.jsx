import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/m/mw9rpgbpv.css';
import '../../css/b/bgf0p5bok.css';
import '../../css/g/g32ieslwg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="mw9rpgbpv wm-shadow"/><path class="bgf0p5bok wm-shadow"/><path class="g32ieslwg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:person-dancing"} {...others} />);
}

export default Component;
