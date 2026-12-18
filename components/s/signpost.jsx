import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/b/b-lcf4any.css';
import '../../css/q/qormogb0c.css';
import '../../css/l/lt7j86jjt.css';
import '../../css/n/n5f02lnwo.css';
import '../../css/f/f27e293xl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="b-lcf4any"/><path class="qormogb0c"/><path class="lt7j86jjt"/><path class="n5f02lnwo"/><path class="f27e293xl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:signpost"} {...others} />);
}

export default Component;
