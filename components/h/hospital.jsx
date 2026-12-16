import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/u/uywvhz-8b.css';
import '../../css/e/erhmtjv1p.css';
import '../../css/k/kt87bub9s.css';
import '../../css/j/ju4nmgbkt.css';
import '../../css/o/os_jrw_ti.css';
import '../../css/j/jgtis7b9v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="uywvhz-8b"/><path class="erhmtjv1p"/><path class="kt87bub9s wm-shine"/><path class="ju4nmgbkt wm-k"/><path class="os_jrw_ti wm-a"/><path class="jgtis7b9v wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:hospital"} {...others} />);
}

export default Component;
