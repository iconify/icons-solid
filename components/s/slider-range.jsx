import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bij3zcbco.css';
import '../../css/x/xfgecdbpk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="3" x2="5" y1="12" y2="12"/><circle class="bij3zcbco"/><line x1="10" x2="14" y1="12" y2="12"/><circle class="xfgecdbpk"/><line x1="19" x2="21" y1="12" y2="12"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:slider-range"} {...others} />);
}

export default Component;
