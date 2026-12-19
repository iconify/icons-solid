import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/c3wxhjd4l.css';
import '../../css/c/c4vw-q_cy.css';
import '../../css/h/htp186gwb.css';
import '../../css/o/osvyombjx.css';
import '../../css/q/qszkj6xft.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="c3wxhjd4l"/><path class="c4vw-q_cy"/><path class="htp186gwb"/><path class="osvyombjx"/><path class="qszkj6xft"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:microscope-twotone"} {...others} />);
}

export default Component;
