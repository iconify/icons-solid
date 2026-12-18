import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/cru51pbba.css';
import '../../css/s/s-xpyac_b.css';
import '../../css/h/hhk28wbdi.css';
import '../../css/y/yy-abtc8r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="cru51pbba"/><path class="s-xpyac_b"/><path class="hhk28wbdi"/><path class="yy-abtc8r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:database-zap"} {...others} />);
}

export default Component;
