import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pjhfr6b3y.css';
import '../../css/w/weuabdj9j.css';
import '../../css/w/w04uop_bh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="pjhfr6b3y"/><path class="weuabdj9j"/><path class="w04uop_bh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:eye-drops"} {...others} />);
}

export default Component;
