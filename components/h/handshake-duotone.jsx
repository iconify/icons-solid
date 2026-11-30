import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/x4utlhb8b.css';
import '../../css/o/onku90bwd.css';
import '../../css/a/alsaq-bdl.css';
import '../../css/p/p-pn0xr-z.css';
import '../../css/j/ja2um_juo.css';
import '../../css/d/dhuhe7b6i.css';
import '../../css/k/k5xtufzbh.css';
import '../../css/j/jbz8vdrnc.css';
import '../../css/d/dch6bk3kv.css';
import '../../css/d/d8-u97snb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="x4utlhb8b"/><path class="onku90bwd"/><path class="alsaq-bdl"/><path class="p-pn0xr-z"/><path class="ja2um_juo"/><path class="dhuhe7b6i"/><path class="k5xtufzbh"/><path class="jbz8vdrnc"/><path class="dch6bk3kv"/><path class="d8-u97snb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:handshake-duotone"} {...others} />);
}

export default Component;
