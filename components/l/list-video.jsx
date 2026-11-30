import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/r/rwa6vjbzp.css';
import '../../css/d/dqfn_wbqb.css';
import '../../css/f/f9n50jb9e.css';
import '../../css/b/b8tr_hbwh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="rwa6vjbzp"/><path class="dqfn_wbqb"/><path class="f9n50jb9e"/><path class="b8tr_hbwh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:list-video"} {...others} />);
}

export default Component;
