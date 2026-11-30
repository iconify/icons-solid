import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/a/aot6wgbrd.css';
import '../../css/m/mchkmr-mw.css';
import '../../css/b/btiit-xxw.css';
import '../../css/h/hzxosubte.css';
import '../../css/l/lgrs6c8as.css';
import '../../css/f/f_52vn_dw.css';
import '../../css/t/t0bwhibdc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="aot6wgbrd"/><path class="mchkmr-mw"/><path class="btiit-xxw"/><path class="hzxosubte"/><path class="lgrs6c8as"/><path class="f_52vn_dw"/><path class="t0bwhibdc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:radio-tower-duotone"} {...others} />);
}

export default Component;
