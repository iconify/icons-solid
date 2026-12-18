import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/o/o2h3yn8gr.css';
import '../../css/k/kzyu_oklv.css';
import '../../css/j/jywbhhbfc.css';
import '../../css/f/fd3c50b6m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="o2h3yn8gr"/><path class="kzyu_oklv"/><path class="jywbhhbfc"/><path class="fd3c50b6m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:inbox-incoming"} {...others} />);
}

export default Component;
