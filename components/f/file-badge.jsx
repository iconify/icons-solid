import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/blt00tb_l.css';
import '../../css/z/z6cnyactl.css';
import '../../css/y/yaihjdbys.css';
import '../../css/k/k20nbmbav.css';
import '../../css/l/l41appl6v.css';
import '../../css/h/h7mgk4buo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="blt00tb_l wm-k"/><path class="wm-deco z6cnyactl"/><path class="wm-k yaihjdbys"/><path class="k20nbmbav wm-k"/><path class="l41appl6v wm-shadow"/><path class="h7mgk4buo wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-valentine:file-badge"} {...others} />);
}

export default Component;
