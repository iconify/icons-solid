import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/ej7qgq1ff.css';
import '../../css/u/u7vuhfbol.css';
import '../../css/p/pb3hv2bab.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="ej7qgq1ff"/><path class="u7vuhfbol"/><path class="pb3hv2bab"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:rows-2-plus-top-duotone"} {...others} />);
}

export default Component;
