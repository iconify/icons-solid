import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y8rvaabnv.css';
import '../../css/n/nctionbyi.css';
import '../../css/w/wazva1fts.css';
import '../../css/i/io1x7ub5e.css';
import '../../css/h/hpbn1vbyk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="y8rvaabnv"/><path class="nctionbyi"/><path class="wazva1fts"/><path class="io1x7ub5e"/><path class="hpbn1vbyk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:wallet-minimal-add"} {...others} />);
}

export default Component;
