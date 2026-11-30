import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jfgoaebau.css';
import '../../css/x/xe3_6cb_s.css';
import '../../css/j/j8njhabyg.css';
import '../../css/v/vr-5bobvd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="jfgoaebau"/><path class="xe3_6cb_s"/><path class="j8njhabyg"/><path class="vr-5bobvd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:highlighter-duotone"} {...others} />);
}

export default Component;
