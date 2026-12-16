import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/e/eiwfracmy.css';
import '../../css/k/kll4e6bwj.css';
import '../../css/p/pn9kr2bbf.css';
import '../../css/i/i9dzb0bhj.css';
import '../../css/a/af7krjb1l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="eiwfracmy wm-shadow"/><path class="kll4e6bwj"/><path class="pn9kr2bbf"/><path class="i9dzb0bhj"/><path class="af7krjb1l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:hand-sanitizer"} {...others} />);
}

export default Component;
