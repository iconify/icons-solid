import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/e/e5rk9c65y.css';
import '../../css/s/s45x-eokh.css';
import '../../css/t/t218te2ox.css';
import '../../css/x/xqkym5imc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="e5rk9c65y wm-deco"/><path class="s45x-eokh wm-deco"/><path class="t218te2ox wm-deco"/><path class="xqkym5imc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:peach-blueprint"} {...others} />);
}

export default Component;
