import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/x6-f_sb4f.css';
import '../../css/v/vf163sbzq.css';
import '../../css/p/pzi0aubeu.css';
import '../../css/q/qdpuffbcl.css';
import '../../css/m/m1v3fu2vp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="x6-f_sb4f"/><path class="vf163sbzq"/><path class="pzi0aubeu"/><path class="qdpuffbcl"/><path class="m1v3fu2vp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:paw"} {...others} />);
}

export default Component;
