import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/i/iw4zfshci.css';
import '../../css/b/bie2olbkw.css';
import '../../css/y/y8vvsdbsq.css';
import '../../css/a/a6t2vm4vw.css';
import '../../css/h/hpfvzxb6q.css';
import '../../css/m/mk4fo_b5p.css';
import '../../css/s/shlsp-37i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="iw4zfshci wm-shadow"/><path class="bie2olbkw"/><path class="y8vvsdbsq"/><path class="a6t2vm4vw"/><path class="hpfvzxb6q"/><path class="mk4fo_b5p"/><path class="shlsp-37i wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:toaster"} {...others} />);
}

export default Component;
