import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/k/k0l633lzq.css';
import '../../css/e/eaxxfbc6t.css';
import '../../css/l/l4vdwj_xz.css';
import '../../css/k/kctu6fbwh.css';
import '../../css/b/b2qohnadj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="k0l633lzq"/><path class="eaxxfbc6t wm-shine"/><path class="l4vdwj_xz wm-k"/><path class="kctu6fbwh wm-a"/><path class="b2qohnadj wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:switch-camera"} {...others} />);
}

export default Component;
