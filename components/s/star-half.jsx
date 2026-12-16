import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/n/n_onurb-c.css';
import '../../css/v/vh5jy7bgm.css';
import '../../css/j/jrv3r4b4k.css';
import '../../css/u/u2va9fv5d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="n_onurb-c wm-shadow"/><path class="vh5jy7bgm wm-shadow"/><path class="jrv3r4b4k"/><path class="u2va9fv5d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:star-half"} {...others} />);
}

export default Component;
