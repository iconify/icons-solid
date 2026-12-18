import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/f/f-gkwqbhf.css';
import '../../css/w/w4480ntoo.css';
import '../../css/c/cx5sm-wzp.css';
import '../../css/w/wgv1v65hk.css';
import '../../css/v/vhzffxbuz.css';
import '../../css/c/c10qsmy7g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="f-gkwqbhf"/><path class="w4480ntoo"/><path class="cx5sm-wzp"/><path class="wgv1v65hk"/><path class="vhzffxbuz"/><path class="c10qsmy7g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:garage"} {...others} />);
}

export default Component;
