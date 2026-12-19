import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/z9w76sbxh.css';
import '../../css/u/uy5h9v1dx.css';
import '../../css/t/tokx6ighc.css';
import '../../css/o/o-wij4pyx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="z9w76sbxh"/><path class="uy5h9v1dx"/><path class="tokx6ighc"/><path class="o-wij4pyx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:hashtag-broken"} {...others} />);
}

export default Component;
