import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xc-pvggcc.css';
import '../../css/f/fp0mh1bzu.css';
import '../../css/y/ymwkalb4v.css';
import '../../css/b/bjwvwpwul.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="xc-pvggcc"/><path class="fp0mh1bzu"/><path class="ymwkalb4v"/><path class="bjwvwpwul"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:chart-bubble"} {...others} />);
}

export default Component;
