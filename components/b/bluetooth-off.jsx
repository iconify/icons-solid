import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/g/g0h2hjp2k.css';
import '../../css/e/eoh_0mbty.css';
import '../../css/p/p2_iwnfcg.css';
import '../../css/k/kmmkptxcs.css';
import '../../css/m/moc4umb6y.css';
import '../../css/y/ys_efrx5m.css';
import '../../css/s/slfsh9r5k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="g0h2hjp2k wm-shadow"/><path class="eoh_0mbty wm-shadow"/><path class="p2_iwnfcg wm-shadow"/><path class="kmmkptxcs wm-k"/><path class="moc4umb6y wm-k"/><path class="wm-s ys_efrx5m"/><path class="slfsh9r5k wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:bluetooth-off"} {...others} />);
}

export default Component;
