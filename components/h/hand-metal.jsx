import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/a/agbf1h8ri.css';
import '../../css/h/hnqdglbnj.css';
import '../../css/a/a2m16x0ok.css';
import '../../css/r/rj9rogb5w.css';
import '../../css/a/acz239kho.css';
import '../../css/f/fpr348e2o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="agbf1h8ri wm-shadow"/><path class="hnqdglbnj"/><path class="a2m16x0ok"/><path class="rj9rogb5w"/><path class="acz239kho wm-shine"/><path class="fpr348e2o wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:hand-metal"} {...others} />);
}

export default Component;
