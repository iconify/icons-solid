import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/v/vsh9-qb_i.css';
import '../../css/t/tanfm_bpg.css';
import '../../css/h/hxp7rzg3e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="vsh9-qb_i"/><path class="tanfm_bpg"/><path class="hxp7rzg3e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:candy"} {...others} />);
}

export default Component;
