import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/s/sul8xtbfm.css';
import '../../css/m/mrol3lfjm.css';
import '../../css/h/hpwnb0bhu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="sul8xtbfm"/><path class="mrol3lfjm"/><path class="hpwnb0bhu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:code-2"} {...others} />);
}

export default Component;
