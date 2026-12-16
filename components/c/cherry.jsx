import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/y/yzgjpubpd.css';
import '../../css/y/ywvhtybgo.css';
import '../../css/z/zzt357bho.css';
import '../../css/t/t3x-erqdc.css';
import '../../css/t/t-ecnmb7t.css';
import '../../css/p/pxd6q6fhn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="yzgjpubpd"/><path class="wm-shine ywvhtybgo"/><path class="wm-k zzt357bho"/><path class="t3x-erqdc wm-a"/><path class="t-ecnmb7t"/><path class="pxd6q6fhn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:cherry"} {...others} />);
}

export default Component;
