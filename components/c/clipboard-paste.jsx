import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/h/h3ucyxbnd.css';
import '../../css/n/n5-6qvbqg.css';
import '../../css/f/ft4xfxbxu.css';
import '../../css/z/zaf5-kozl.css';
import '../../css/p/pb0y-e3gn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGWkZ6KevA" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="h3ucyxbnd"/></mask></defs><g mask="url(#SVGWkZ6KevA)"><path class="n5-6qvbqg"/></g><path class="ft4xfxbxu"/><path class="zaf5-kozl"/><path class="pb0y-e3gn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:clipboard-paste"} {...others} />);
}

export default Component;
