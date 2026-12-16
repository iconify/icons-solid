import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/f/fatpkha3h.css';
import '../../css/w/wu13tacsd.css';
import '../../css/k/kq2jb2b9x.css';
import '../../css/d/d0q_dgbni.css';
import '../../css/s/ssclh5zpm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="fatpkha3h wm-shadow"/><path class="wu13tacsd"/><path class="kq2jb2b9x"/><path class="d0q_dgbni"/><path class="ssclh5zpm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:ice-cream-bowl"} {...others} />);
}

export default Component;
