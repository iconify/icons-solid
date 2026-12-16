import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/z/z1wpzhb8d.css';
import '../../css/v/v5z20j8ug.css';
import '../../css/b/b4_7u2lte.css';
import '../../css/z/zvgoskbhx.css';
import '../../css/g/g-lzwh67d.css';
import '../../css/w/w8uf58btr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="wm-deco z1wpzhb8d"/><path class="v5z20j8ug wm-deco"/><path class="b4_7u2lte wm-k"/><path class="wm-a zvgoskbhx"/><path class="g-lzwh67d wm-a"/><circle class="w8uf58btr wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:firecracker-blueprint"} {...others} />);
}

export default Component;
