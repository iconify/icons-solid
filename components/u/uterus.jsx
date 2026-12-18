import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yf_4enbbn.css';
import '../../css/y/y2w0_hbmh.css';
import '../../css/x/xzbk_7bof.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yf_4enbbn"/><circle class="y2w0_hbmh"/><circle class="xzbk_7bof"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:uterus"} {...others} />);
}

export default Component;
