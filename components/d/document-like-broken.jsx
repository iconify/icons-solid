import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hwnyug1tx.css';
import '../../css/e/ezsorxwvo.css';
import '../../css/r/rus8x7bib.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hwnyug1tx"/><path class="ezsorxwvo"/><path class="rus8x7bib"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:document-like-broken"} {...others} />);
}

export default Component;
