import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/y8-kqacwa.css';
import '../../css/j/jyj8uubcd.css';
import '../../css/a/ax6933v7l.css';
import '../../css/h/h5aasnoaq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="y8-kqacwa"/><path class="jyj8uubcd"/><path class="ax6933v7l"/><path class="h5aasnoaq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:navigation-2-off-duotone"} {...others} />);
}

export default Component;
