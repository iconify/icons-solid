import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/k-kdkih5h.css';
import '../../css/w/wt85szblx.css';
import '../../css/p/ptd7jgbpa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="k-kdkih5h"/><path class="wt85szblx"/><path clip-rule="evenodd" class="ptd7jgbpa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:map-pinned-duotone"} {...others} />);
}

export default Component;
