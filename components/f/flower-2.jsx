import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/z/zd8-y_bah.css';
import '../../css/p/ppg4fibre.css';
import '../../css/p/pr28dzb8i.css';
import '../../css/g/gy80r8b7a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="wm-k zd8-y_bah"/><path class="ppg4fibre wm-a"/><path class="pr28dzb8i"/><path class="gy80r8b7a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:flower-2"} {...others} />);
}

export default Component;
