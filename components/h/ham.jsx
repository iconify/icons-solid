import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/g/g9t2l5ijg.css';
import '../../css/v/vp5r0dq1x.css';
import '../../css/x/xmcmqobwm.css';
import '../../css/z/zk0e9bc1g.css';
import '../../css/l/lfke1-89i.css';
import '../../css/j/jjrsghbtv.css';
import '../../css/a/awgt6cbcj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="g9t2l5ijg"/><path class="vp5r0dq1x"/><path class="wm-shine xmcmqobwm"/><path class="wm-k zk0e9bc1g"/><path class="lfke1-89i wm-a"/><path class="jjrsghbtv"/><path class="awgt6cbcj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:ham"} {...others} />);
}

export default Component;
