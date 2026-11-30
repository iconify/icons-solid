import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/w/w50k_3b1i.css';
import '../../css/m/mljpvsbwl.css';
import '../../css/e/e-r0fubyr.css';
import '../../css/d/dqlv7nb3j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGCOJnjdvV" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="w50k_3b1i"/></mask></defs><g mask="url(#SVGCOJnjdvV)"><path class="mljpvsbwl"/></g><path class="e-r0fubyr"/><path class="dqlv7nb3j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:sticky-notes"} {...others} />);
}

export default Component;
