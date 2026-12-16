import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/big0zwj_w.css';
import '../../css/y/yrllf1bki.css';
import '../../css/p/pt3g7kddl.css';
import '../../css/l/lulvdr1cj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="big0zwj_w"/><path class="wm-a yrllf1bki"/><path class="pt3g7kddl"/><path class="lulvdr1cj wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:shoe-duo"} {...others} />);
}

export default Component;
