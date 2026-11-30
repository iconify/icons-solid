import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wn7nf8ols.css';
import '../../css/w/wbnn9mb0a.css';
import '../../css/h/hw_sn9wmj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="wn7nf8ols"/><path class="wbnn9mb0a"/><path class="hw_sn9wmj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:square-split-vertical"} {...others} />);
}

export default Component;
