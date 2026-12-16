import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/n/nr_wo1btp.css';
import '../../css/w/w156uebeh.css';
import '../../css/p/p7fj64bmw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="nr_wo1btp wm-shadow"/><path class="w156uebeh"/><path class="p7fj64bmw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:spider-web"} {...others} />);
}

export default Component;
