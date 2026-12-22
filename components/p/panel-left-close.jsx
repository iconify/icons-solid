import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/y/yqvxjgb1d.css';
import '../../css/p/pzibpzy-h.css';
import '../../css/i/igxu_ibof.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="yqvxjgb1d"/><path class="pzibpzy-h"/><path class="igxu_ibof"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:panel-left-close"} {...others} />);
}

export default Component;
