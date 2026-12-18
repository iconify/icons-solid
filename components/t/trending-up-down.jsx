import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/c4ucqxb7a.css';
import '../../css/x/xrmpdsbqd.css';
import '../../css/h/h8ryorltg.css';
import '../../css/x/xshwcabjh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="c4ucqxb7a"/><path class="xrmpdsbqd"/><path class="h8ryorltg"/><path class="xshwcabjh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:trending-up-down"} {...others} />);
}

export default Component;
