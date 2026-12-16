import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/u/u3t7gh2cg.css';
import '../../css/l/lp8n5f0mi.css';

const viewBox = {"width":209,"height":209};
const content = `<g class="ft5dv1b6b"><path class="u3t7gh2cg"/><path class="lp8n5f0mi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:blockstream-light"} {...others} />);
}

export default Component;
