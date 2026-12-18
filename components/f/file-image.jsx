import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/p/pdsd22bma.css';
import '../../css/r/rv66l023t.css';
import '../../css/v/v-l30lnlu.css';
import '../../css/b/b4m72db6i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="pdsd22bma"/><path class="rv66l023t"/><path class="v-l30lnlu"/><path class="b4m72db6i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:file-image"} {...others} />);
}

export default Component;
