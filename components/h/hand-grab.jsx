import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/p/p5v7-jboa.css';
import '../../css/i/i2flrachx.css';
import '../../css/q/q-kaihbnj.css';
import '../../css/n/n5-s8jc-y.css';
import '../../css/z/zlwqbjuuo.css';
import '../../css/r/rva_m3bde.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="p5v7-jboa"/><path class="i2flrachx"/><path class="q-kaihbnj wm-shine"/><path class="n5-s8jc-y"/><path class="zlwqbjuuo"/><path class="rva_m3bde"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:hand-grab"} {...others} />);
}

export default Component;
