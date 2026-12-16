import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/w/wjpcdrbil.css';
import '../../css/d/do_gaobru.css';
import '../../css/r/ru6iwwbio.css';
import '../../css/b/b00r775cu.css';
import '../../css/x/xpro6_72j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="wjpcdrbil"/><path class="do_gaobru"/><path class="ru6iwwbio wm-shine"/><path class="b00r775cu wm-k"/><path class="wm-a xpro6_72j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:certificate"} {...others} />);
}

export default Component;
