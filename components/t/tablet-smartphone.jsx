import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/t/tnhy14b6w.css';
import '../../css/y/y07z_zkhh.css';
import '../../css/s/sndgm1lqq.css';
import '../../css/o/ocevhi35v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVG0dTtZcDt" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="tnhy14b6w"/></mask></defs><g mask="url(#SVG0dTtZcDt)"><path class="y07z_zkhh"/></g><path class="sndgm1lqq"/><path class="ocevhi35v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:tablet-smartphone"} {...others} />);
}

export default Component;
