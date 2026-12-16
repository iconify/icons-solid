import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/u/usi-n8bvl.css';
import '../../css/f/f2-ae5ogi.css';
import '../../css/t/t6r2o5b-o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="usi-n8bvl"/><path class="f2-ae5ogi"/><path class="t6r2o5b-o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:sim-card"} {...others} />);
}

export default Component;
