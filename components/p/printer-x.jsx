import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/u/u7rs50jjh.css';
import '../../css/o/oexy5_klq.css';
import '../../css/w/w4e6wksuj.css';
import '../../css/i/i6zhixbti.css';
import '../../css/x/xxph8h5vk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVG8SCvyeaO" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="u7rs50jjh"/></mask></defs><g mask="url(#SVG8SCvyeaO)"><path class="oexy5_klq"/></g><g mask="url(#SVG8SCvyeaO)"><path class="w4e6wksuj"/></g><path class="i6zhixbti"/><path class="xxph8h5vk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:printer-x"} {...others} />);
}

export default Component;
