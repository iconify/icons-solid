import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/h2jjbl4lv.css';
import '../../css/c/c4vw-q_cy.css';
import '../../css/h/htp186gwb.css';
import '../../css/j/j-mzfob-v.css';
import '../../css/x/xlred--di.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="h2jjbl4lv"/><path class="c4vw-q_cy"/><path class="htp186gwb"/><path class="j-mzfob-v"/><path class="xlred--di"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:microscope-broken"} {...others} />);
}

export default Component;
