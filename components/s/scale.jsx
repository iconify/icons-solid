import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/dltyx1bab.css';
import '../../css/f/f5k6qgbgv.css';
import '../../css/p/p9r4gheyd.css';
import '../../css/u/ua032wbyl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="dltyx1bab"/><path class="f5k6qgbgv"/><path class="p9r4gheyd"/><path class="ua032wbyl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:scale"} {...others} />);
}

export default Component;
