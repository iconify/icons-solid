import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/q/q6aucdx9g.css';
import '../../css/p/psr80cc3b.css';
import '../../css/d/d_ei6sb0e.css';
import '../../css/x/xc66gvbie.css';
import '../../css/q/qr99lzb6c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="q6aucdx9g wm-shadow"/><path class="psr80cc3b"/><path class="d_ei6sb0e"/><path class="xc66gvbie"/><path class="qr99lzb6c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:coffin"} {...others} />);
}

export default Component;
