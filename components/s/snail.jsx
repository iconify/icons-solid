import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/o/ok1fd9brd.css';
import '../../css/p/pmg6jnbcj.css';
import '../../css/b/bdxzfkzzn.css';
import '../../css/f/fbtizfb7i.css';
import '../../css/g/gnbva0-7i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="ok1fd9brd wm-shadow"/><path class="pmg6jnbcj"/><path class="bdxzfkzzn"/><path class="fbtizfb7i"/><path class="gnbva0-7i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:snail"} {...others} />);
}

export default Component;
