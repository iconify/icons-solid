import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/o/ok7nxnbbz.css';
import '../../css/f/f94ku0ktf.css';
import '../../css/e/etfnmob-y.css';
import '../../css/n/nbfnze5qj.css';
import '../../css/v/v207vpb8v.css';
import '../../css/b/b64u-yb2x.css';
import '../../css/u/uitlutb1z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="ok7nxnbbz wm-shadow"/><path class="f94ku0ktf"/><path class="etfnmob-y"/><path class="nbfnze5qj"/><path class="v207vpb8v"/><path class="b64u-yb2x"/><path class="uitlutb1z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:beef"} {...others} />);
}

export default Component;
