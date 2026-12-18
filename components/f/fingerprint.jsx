import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/ytn097v8u.css';
import '../../css/k/krtz2m_gw.css';
import '../../css/a/a3xwtdbwi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ytn097v8u"/><path class="krtz2m_gw"/><path class="a3xwtdbwi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:fingerprint"} {...others} />);
}

export default Component;
