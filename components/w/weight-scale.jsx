import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/htm9gf6af.css';
import '../../css/e/ei5m_obve.css';
import '../../css/r/rb4hf0b1y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="htm9gf6af"/><path class="ei5m_obve"/><path class="rb4hf0b1y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:weight-scale"} {...others} />);
}

export default Component;
