import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/fedcplz7w.css';
import '../../css/t/tt1-1m_xt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="fedcplz7w"/><path class="tt1-1m_xt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:at-sign"} {...others} />);
}

export default Component;
