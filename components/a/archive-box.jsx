import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/e/es9yy7b6f.css';
import '../../css/j/jumr-bs9t.css';
import '../../css/y/y8biyd8nd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="es9yy7b6f"/><path class="jumr-bs9t"/><path class="y8biyd8nd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:archive-box"} {...others} />);
}

export default Component;
