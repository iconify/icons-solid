import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/e/eaoxngb7f.css';
import '../../css/j/j9oibyb_g.css';
import '../../css/l/lryy93byj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="eaoxngb7f"/><path class="j9oibyb_g"/><path class="lryy93byj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:mail-new-2"} {...others} />);
}

export default Component;
