import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m_oktub4i.css';
import '../../css/t/ttgxykylk.css';
import '../../css/o/oy_umr10b.css';
import '../../css/z/z86i_691m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="m_oktub4i"/><path class="ttgxykylk"/><path class="oy_umr10b"/><path class="z86i_691m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:volume-cross-broken"} {...others} />);
}

export default Component;
