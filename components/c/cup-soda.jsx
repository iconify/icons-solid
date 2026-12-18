import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/bvdwyuzzv.css';
import '../../css/p/plgjlfs3i.css';
import '../../css/q/q6icq1b5r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="bvdwyuzzv"/><path class="plgjlfs3i"/><path class="q6icq1b5r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:cup-soda"} {...others} />);
}

export default Component;
