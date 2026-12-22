import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v7r1inbsi.css';
import '../../css/z/z0jcg8iku.css';
import '../../css/t/tnjwacbck.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="v7r1inbsi"/><path class="z0jcg8iku"/><path class="tnjwacbck"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:user-round-question-mark-duotone"} {...others} />);
}

export default Component;
