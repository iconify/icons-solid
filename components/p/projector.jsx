import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/o/ojoqbccaz.css';
import '../../css/x/xkg02ux2f.css';
import '../../css/z/zei7826st.css';
import '../../css/z/zns-pjw2n.css';
import '../../css/c/cpx6lvbwe.css';
import '../../css/v/v3see5b9d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGXwLMVd6C" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="ojoqbccaz"/></mask></defs><g mask="url(#SVGXwLMVd6C)"><path class="xkg02ux2f"/></g><g mask="url(#SVGXwLMVd6C)"><path class="zei7826st"/></g><g mask="url(#SVGXwLMVd6C)"><path class="zns-pjw2n"/></g><g mask="url(#SVGXwLMVd6C)"><path class="cpx6lvbwe"/></g><path class="v3see5b9d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:projector"} {...others} />);
}

export default Component;
