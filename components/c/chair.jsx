import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/ehs_l2b2i.css';
import '../../css/w/wt7799b2c.css';
import '../../css/z/zvwj1nbbq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ehs_l2b2i"/><path class="wt7799b2c"/><path class="zvwj1nbbq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:chair"} {...others} />);
}

export default Component;
