import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mx9wrzzxx.css';
import '../../css/y/yuf9zwh7j.css';
import '../../css/a/af0t7ab1e.css';
import '../../css/r/r8v4xzbwr.css';
import '../../css/h/h5aasnoaq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="mx9wrzzxx"/><path class="yuf9zwh7j"/><path class="af0t7ab1e"/><path class="r8v4xzbwr"/><path class="h5aasnoaq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:milk-off-duotone"} {...others} />);
}

export default Component;
