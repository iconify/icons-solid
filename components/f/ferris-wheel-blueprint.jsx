import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/q/qi5691bsu.css';
import '../../css/l/l3hji8aew.css';
import '../../css/r/rbzq4bjzv.css';
import '../../css/z/zx18jpqzu.css';
import '../../css/i/ifeu10b9y.css';
import '../../css/d/d3kz5fo7d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="qi5691bsu wm-deco"/><path class="l3hji8aew wm-deco"/><path class="rbzq4bjzv wm-deco"/><path class="wm-k zx18jpqzu"/><path class="ifeu10b9y wm-a"/><path class="d3kz5fo7d wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:ferris-wheel-blueprint"} {...others} />);
}

export default Component;
