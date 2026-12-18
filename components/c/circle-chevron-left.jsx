import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/v/vsk0alb7r.css';
import '../../css/c/c6-kw9byc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="vsk0alb7r"/><path transform="matrix(.52 0 0 .52 5.76 5.76)" class="c6-kw9byc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:circle-chevron-left"} {...others} />);
}

export default Component;
