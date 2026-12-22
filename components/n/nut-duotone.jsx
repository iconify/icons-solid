import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/r/rnq21wdnx.css';
import '../../css/s/s45munbmj.css';
import '../../css/h/h63jqk32m.css';
import '../../css/f/ftkcqcc7w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="rnq21wdnx"/><path class="s45munbmj"/><path class="h63jqk32m"/><path class="ftkcqcc7w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:nut-duotone"} {...others} />);
}

export default Component;
