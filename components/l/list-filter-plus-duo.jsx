import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cbtxjhbiv.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tipv09ign.css';
import '../../css/i/ieax75b0p.css';
import '../../css/y/ymsjmsb1j.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="cbtxjhbiv secondary"/><g class="dt0cm9dhy primary"><path class="tipv09ign"/><path class="ieax75b0p"/><path class="ymsjmsb1j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:list-filter-plus-duo"} {...others} />);
}

export default Component;
