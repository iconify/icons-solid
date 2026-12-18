import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gfp64sb4u.css';
import '../../css/s/s-xpyac_b.css';
import '../../css/x/xba47gbqy.css';
import '../../css/j/jhvqjybjh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="gfp64sb4u"/><path class="s-xpyac_b"/><path class="xba47gbqy"/><path class="jhvqjybjh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:database-x"} {...others} />);
}

export default Component;
