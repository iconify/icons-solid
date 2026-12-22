import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/n/n9f5zh5ki.css';
import '../../css/j/jkndrg20y.css';
import '../../css/l/lqj198tgx.css';
import '../../css/z/zcr1x735a.css';
import '../../css/k/k1iarubwk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="n9f5zh5ki"/><path class="jkndrg20y"/><path class="lqj198tgx"/><path class="zcr1x735a"/><path class="k1iarubwk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:ticket-check"} {...others} />);
}

export default Component;
