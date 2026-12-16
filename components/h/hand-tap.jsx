import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jw2nqibcu.css';
import '../../css/m/m_i7-ylfm.css';
import '../../css/c/cx7jtgo_u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="jw2nqibcu"/><path class="m_i7-ylfm"/><path class="cx7jtgo_u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:hand-tap"} {...others} />);
}

export default Component;
