import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/dltyx1bab.css';
import '../../css/f/f5k6qgbgv.css';
import '../../css/x/xhyt0iolb.css';
import '../../css/q/q7vl4qbvi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="dltyx1bab"/><path class="f5k6qgbgv"/><path class="xhyt0iolb"/><path class="q7vl4qbvi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:scale"} {...others} />);
}

export default Component;
