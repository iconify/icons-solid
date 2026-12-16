import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/c/cxhyijbuc.css';
import '../../css/g/g2l6d5b6f.css';
import '../../css/z/z4ejru58m.css';
import '../../css/x/x8myje-dh.css';
import '../../css/n/n5m0x2-qc.css';
import '../../css/d/dabpiibvs.css';
import '../../css/j/jk1af8kcy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="cxhyijbuc"/><path class="g2l6d5b6f"/><path class="wm-shine z4ejru58m"/><path class="wm-k x8myje-dh"/><path class="n5m0x2-qc wm-a"/><path class="dabpiibvs"/><path class="jk1af8kcy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:eraser"} {...others} />);
}

export default Component;
