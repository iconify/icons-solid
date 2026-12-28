import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/q/q4n8ipeli.css';
import '../../css/f/fz7tsrbsf.css';
import '../../css/d/d3-n8ybro.css';
import '../../css/q/qgbuytb1r.css';
import '../../css/b/b4puekbox.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGuCqqHdDp" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="q4n8ipeli"/></mask></defs><g mask="url(#SVGuCqqHdDp)"><path class="fz7tsrbsf"/></g><g mask="url(#SVGuCqqHdDp)"><path class="d3-n8ybro"/></g><path class="qgbuytb1r"/><path class="b4puekbox"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:printer-x"} {...others} />);
}

export default Component;
