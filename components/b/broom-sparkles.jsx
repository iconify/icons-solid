import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/l38rpmbib.css';
import '../../css/f/f6iv6zd4w.css';
import '../../css/m/m_ma3dbzt.css';
import '../../css/v/vewn4yhnq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="l38rpmbib"/><path class="f6iv6zd4w"/><path class="m_ma3dbzt"/><path class="vewn4yhnq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:broom-sparkles"} {...others} />);
}

export default Component;
