import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/g/gp1zgz1ju.css';
import '../../css/g/gwdqo3j0l.css';
import '../../css/d/d3-n8ybro.css';
import '../../css/h/hmgnjehxf.css';
import '../../css/b/b4puekbox.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGg1iL2boJ" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="gp1zgz1ju"/></mask></defs><g mask="url(#SVGg1iL2boJ)"><path class="gwdqo3j0l"/></g><g mask="url(#SVGg1iL2boJ)"><path class="d3-n8ybro"/></g><path class="hmgnjehxf"/><path class="b4puekbox"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:printer-x"} {...others} />);
}

export default Component;
