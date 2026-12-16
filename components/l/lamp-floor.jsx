import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/l/ldg5gjsgn.css';
import '../../css/s/stsa0hu0j.css';
import '../../css/a/aiblb2bgb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="ldg5gjsgn"/><path class="stsa0hu0j"/><path class="aiblb2bgb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:lamp-floor"} {...others} />);
}

export default Component;
