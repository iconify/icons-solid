import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/d/dgqk68f6h.css';
import '../../css/g/g44mj7bdx.css';
import '../../css/u/u9qensbti.css';
import '../../css/s/sd0h25zcf.css';
import '../../css/v/vjr9r3b2w.css';
import '../../css/a/aq17whb8y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="dgqk68f6h wm-shadow"/><path class="g44mj7bdx"/><path class="u9qensbti"/><path class="sd0h25zcf"/><path class="vjr9r3b2w wm-shine"/><path class="aq17whb8y wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:message-circle-warning"} {...others} />);
}

export default Component;
