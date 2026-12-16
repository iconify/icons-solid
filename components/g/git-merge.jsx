import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/f/fr5u2nylf.css';
import '../../css/y/ynck5_7yv.css';
import '../../css/z/zi6gzhmry.css';
import '../../css/z/zdx7mm1bg.css';
import '../../css/o/o8onwkbdw.css';
import '../../css/i/ii2u77dgg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="fr5u2nylf wm-shadow"/><path class="wm-shadow ynck5_7yv"/><path class="zi6gzhmry"/><path class="zdx7mm1bg"/><path class="o8onwkbdw"/><path class="ii2u77dgg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:git-merge"} {...others} />);
}

export default Component;
